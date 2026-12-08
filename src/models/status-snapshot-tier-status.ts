import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the snapshot. */
export const StatusSnapshotTierStatus = {
  Pending: "pending",
  Completed: "completed",
  Error: "error",
  Recoverable: "recoverable",
  Recovering: "recovering",
} as const;
export type StatusSnapshotTierStatus =
  | (typeof StatusSnapshotTierStatus)[keyof typeof StatusSnapshotTierStatus]
  | (string & {});

export const statusSnapshotTierStatusSchema: EnumSchema<StatusSnapshotTierStatus> =
  s.enumOf<StatusSnapshotTierStatus>(StatusSnapshotTierStatus);
