/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PlatformStatusIncident = {
    id: string;
    title: string;
    state: PlatformStatusIncident.state;
    severity: PlatformStatusIncident.severity;
    /**
     * Ids of the affected components. Empty when it is about everything.
     */
    components: Array<string>;
    started_at: string;
    /**
     * When planned maintenance ends.
     */
    ends_at: string | null;
    resolved_at: string | null;
    updated_at: string;
    /**
     * Opened by the checks, with no word from a person yet.
     */
    automatic: boolean;
    /**
     * Newest first.
     */
    updates: Array<{
        at: string;
        state: 'investigating' | 'identified' | 'monitoring' | 'resolved' | 'planned';
        message: string;
    }>;
};
export namespace PlatformStatusIncident {
    export enum state {
        INVESTIGATING = 'investigating',
        IDENTIFIED = 'identified',
        MONITORING = 'monitoring',
        RESOLVED = 'resolved',
        PLANNED = 'planned',
    }
    export enum severity {
        MINOR = 'minor',
        MAJOR = 'major',
        MAINTENANCE = 'maintenance',
    }
}

