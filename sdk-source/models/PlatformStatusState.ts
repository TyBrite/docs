/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * `operational`: it works. `degraded`: it answers, with something slow or missing. `outage`: it does not work. `maintenance`: planned work is going on.
 * `unknown`: no recent check, so nothing is claimed.
 *
 */
export enum PlatformStatusState {
    OPERATIONAL = 'operational',
    DEGRADED = 'degraded',
    OUTAGE = 'outage',
    MAINTENANCE = 'maintenance',
    UNKNOWN = 'unknown',
}
