/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PlatformStatusDay } from './PlatformStatusDay';
export type PlatformStatusHistory = {
    uptime: number | null;
    days: Array<PlatformStatusDay>;
    components: Array<{
        id: string;
        name: string;
        uptime: number | null;
        days: Array<PlatformStatusDay>;
    }>;
};

