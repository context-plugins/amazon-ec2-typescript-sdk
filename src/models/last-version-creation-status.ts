import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status for the last time a version was created. Each version is a snapshot of what CIDRs
 * matched your rules at that moment in time. The version number increments every time the CIDR list
 * changes due to infrastructure changes.
 */
export const LastVersionCreationStatus = {
  Pending: "pending",
  Success: "success",
  Failure: "failure",
} as const;
export type LastVersionCreationStatus =
  | (typeof LastVersionCreationStatus)[keyof typeof LastVersionCreationStatus]
  | (string & {});

export const lastVersionCreationStatusSchema: EnumSchema<LastVersionCreationStatus> =
  s.enumOf<LastVersionCreationStatus>(LastVersionCreationStatus);
