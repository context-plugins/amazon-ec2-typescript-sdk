import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only supported for UltraServers. Indicates whether you can launch instances into the Capacity
 * Reservation. A Capacity Reservation can have the following launch statuses: launchable - You can
 * launch instances into the Capacity Reservation. unlaunchable - You can't launch instances into
 * the Capacity Reservation. For example, the Capacity Reservation is not active.
 */
export const LaunchStatus = {
  Launchable: "launchable",
  Unlaunchable: "unlaunchable",
} as const;
export type LaunchStatus = (typeof LaunchStatus)[keyof typeof LaunchStatus] | (string & {});

export const launchStatusSchema: EnumSchema<LaunchStatus> = s.enumOf<LaunchStatus>(LaunchStatus);
