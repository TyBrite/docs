/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PlatformStatusIncident } from './PlatformStatusIncident';
import type { PlatformStatusState } from './PlatformStatusState';
export type PlatformStatus = {
    status: PlatformStatusState;
    /**
     * The last check. When it is more than a few minutes old, the states are `unknown`.
     */
    checked_at: string | null;
    components: Array<{
        id: string;
        name: string;
        group: string;
        status: PlatformStatusState;
        /**
         * A service of another company, listed for information. It never counts towards the overall state.
         */
        external: boolean;
    }>;
    /**
     * Open incidents.
     */
    incidents: Array<PlatformStatusIncident>;
    /**
     * Planned maintenance that has not ended.
     */
    maintenance: Array<PlatformStatusIncident>;
    /**
     * The status page for people. `null` on an agency's API address while the agency has not switched its page on.
     */
    page_url: string | null;
};

