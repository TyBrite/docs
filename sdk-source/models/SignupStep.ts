/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * One step of an agency's sign-up journey
 */
export type SignupStep = {
    id: string;
    /**
     * `own` is a question of the agency's own and `page` a page of its own; the others are the ready-made steps
     */
    kind: SignupStep.kind;
    title: string;
    /**
     * The sentence under the title
     */
    line?: string;
    button: string;
    /**
     * The headline beside the step
     */
    side?: string;
    /**
     * The sentence under that headline
     */
    sideLine?: string;
    image?: string;
    video?: string;
    /**
     * Who the step is for, once it is known what the store sells
     */
    who?: SignupStep.who;
    /**
     * The question is answered in the merchant's own words
     */
    words?: boolean;
    /**
     * The step also asks where the merchant heard about the agency
     */
    heard?: boolean;
    may_skip: boolean;
    /**
     * The answers to choose from. Send back `key` when a choice has one, otherwise `title`.
     */
    choices: Array<{
        key?: string;
        title: string;
        line?: string;
        image?: string;
    }>;
    /**
     * For the `question` step, the answers for a store that sells wholesale
     */
    choices_wholesale?: Array<{
        key?: string;
        title: string;
        line?: string;
        image?: string;
    }>;
    /**
     * For a step with `heard`, the places to choose from
     */
    heard_from?: Array<{
        key?: string;
        title: string;
        line?: string;
        image?: string;
    }>;
};
export namespace SignupStep {
    /**
     * `own` is a question of the agency's own and `page` a page of its own; the others are the ready-made steps
     */
    export enum kind {
        ACCOUNT = 'account',
        CODE = 'code',
        STORE = 'store',
        SELL = 'sell',
        WHERE = 'where',
        STOREFRONT = 'storefront',
        QUESTION = 'question',
        PLAN = 'plan',
        FINISH = 'finish',
        OWN = 'own',
        PAGE = 'page',
    }
    /**
     * Who the step is for, once it is known what the store sells
     */
    export enum who {
        EVERYONE = 'everyone',
        SHOPS = 'shops',
        WHOLESALE = 'wholesale',
    }
}

