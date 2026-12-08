import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the snapshot. */
export const StateRestoreSnapshotFromRecycleBinResult = {
  Pending: "pending",
  Completed: "completed",
  Error: "error",
  Recoverable: "recoverable",
  Recovering: "recovering",
} as const;
export type StateRestoreSnapshotFromRecycleBinResult =
  | (typeof StateRestoreSnapshotFromRecycleBinResult)[keyof typeof StateRestoreSnapshotFromRecycleBinResult]
  | (string & {});

export const stateRestoreSnapshotFromRecycleBinResultSchema: EnumSchema<StateRestoreSnapshotFromRecycleBinResult> =
  s.enumOf<StateRestoreSnapshotFromRecycleBinResult>(StateRestoreSnapshotFromRecycleBinResult);
