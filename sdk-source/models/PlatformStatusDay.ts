/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PlatformStatusState } from './PlatformStatusState';
export type PlatformStatusDay = {
    date: string;
    status: PlatformStatusState;
    /**
     * Percent of the checks that passed. `null` on a day without checks.
     */
    uptime: number | null;
    /**
     * Minutes without a check. Given for the whole platform only.
     */
    unchecked_minutes?: number;
};

