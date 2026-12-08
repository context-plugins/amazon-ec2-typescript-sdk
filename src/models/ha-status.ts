import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The SQL Server High Availability status of the instance. Valid values are: processing - The SQL
 * Server High Availability status for the SQL Server High Availability instance is being updated.
 * active - The SQL Server High Availability instance is an active node in an SQL Server High
 * Availability cluster. standby - The SQL Server High Availability instance is a standby failover
 * node in an SQL Server High Availability cluster. invalid - An error occurred due to misconfigured
 * permissions, or unable to dertemine SQL Server High Availability status for the SQL Server High
 * Availability instance.
 */
export const HaStatus = {
  Processing: "processing",
  Active: "active",
  Standby: "standby",
  Invalid: "invalid",
} as const;
export type HaStatus = (typeof HaStatus)[keyof typeof HaStatus] | (string & {});

export const haStatusSchema: EnumSchema<HaStatus> = s.enumOf<HaStatus>(HaStatus);
