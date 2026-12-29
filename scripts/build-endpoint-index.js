#!/usr/bin/env node
// Writes the "All endpoints" pages from the two API specifications, one link per operation:
//   openapi.yaml       → api-reference/endpoints.mdx
//   tldp/openapi.yaml  → tldp/api-reference/endpoints.mdx
// Run it whenever a specification changes. It reads only the operation line, tag, summary and page address,
// so it needs no packages.
// Usage: node scripts/build-endpoint-index.js [--check]
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CHECK = process.argv.includes('--check');
const PAGES = [
  {
    spec: 'openapi.yaml',
    out: 'api-reference/endpoints.mdx',
    title: 'All Galactic Core API endpoints',
    description: 'Every endpoint of the Galactic Core API on one page, grouped by resource, each linked to its reference.',
    intro: 'Every endpoint of the Galactic Core API, grouped by resource. Each one links to its reference page, with its parameters, an example request and the response. For the same operations in TypeScript, see [Every Method by Task](/workflows/method-index).',
  },
  {
    spec: 'tldp/openapi.yaml',
    out: 'tldp/api-reference/endpoints.mdx',
    title: 'All TLDP API endpoints',
    description: 'Every endpoint of the TLDP API on one page, grouped by resource, each linked to its reference.',
    intro: 'Every endpoint of the TLDP API, grouped by resource. Each one links to its reference page, with its parameters, an example request and the response.',
  },
];

// The published address of an operation: spaces become hyphens, "&" and "+" stay, other punctuation is dropped.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9&+\s_-]/g, '').trim().replace(/[\s-]+/g, '-');
const unquote = (s) => {
  const t = s.trim();
  if (/^'.*'$/.test(t)) return t.slice(1, -1).replace(/''/g, "'");
  if (/^".*"$/.test(t)) return JSON.parse(t);
  return t;
};
const escapeMdx = (s) => s.replace(/([{}<>|[\]])/g, '\\$1');

function operations(file) {
  const lines = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n').split('\n');
  const start = lines.indexOf('paths:');
  const found = [];
  let route = null;
  let op = null;
  for (let i = start + 1; i < lines.length && !/^\S/.test(lines[i]); i += 1) {
    const line = lines[i];
    let m;
    if ((m = /^ {2}(['"]?)(\/.*?)\1:\s*$/.exec(line))) { route = m[2]; op = null; }
    else if ((m = /^ {4}(get|post|put|patch|delete):\s*$/.exec(line))) { op = { route, method: m[1].toUpperCase() }; found.push(op); }
    else if (/^ {4}\S/.test(line)) op = null;
    else if (op && (m = /^ {6}summary: (.*)$/.exec(line))) {
      let text = m[1];
      while (/^ {8}\S/.test(lines[i + 1])) { i += 1; text += ` ${lines[i].trim()}`; }
      op.summary = unquote(text);
    } else if (op && /^ {6}tags:\s*$/.test(line)) op.tag = unquote(lines[i + 1].replace(/^\s*- /, ''));
    else if (op && (m = /^ {8}href: (.*)$/.exec(line))) op.href = unquote(m[1]);
  }
  return found;
}

let stale = 0;
for (const page of PAGES) {
  const ops = operations(page.spec);
  const bad = ops.filter((o) => !o.summary || !o.tag);
  if (!ops.length || bad.length) {
    console.error(`${page.spec}: could not read ${bad.length ? bad.map((o) => `${o.method} ${o.route}`).join(', ') : 'any operation'}`);
    process.exit(1);
  }
  const groups = new Map();
  for (const o of ops) groups.set(o.tag, [...(groups.get(o.tag) || []), o]);
  const body = [...groups].map(([tag, list]) => [
    `## ${tag}`,
    '',
    ...list.map((o) => `- [${escapeMdx(o.summary)}](${o.href || `/api-reference/${slug(o.tag)}/${slug(o.summary)}`}): \`${o.method} ${o.route}\``),
  ].join('\n'));
  const text = `---\ntitle: "${page.title}"\nsidebarTitle: "All endpoints"\ndescription: "${page.description}"\n---\n\n${page.intro}\n\n${body.join('\n\n')}\n`;
  const file = path.join(ROOT, page.out);
  const now = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : '';
  if (now === text) { console.log(`${page.out}: up to date, ${ops.length} endpoints`); continue; }
  if (CHECK) { console.error(`${page.out}: out of date; run npm run build:endpoints`); stale = 1; continue; }
  fs.writeFileSync(file, text);
  console.log(`${page.out}: written, ${ops.length} endpoints`);
}
process.exit(stale);
