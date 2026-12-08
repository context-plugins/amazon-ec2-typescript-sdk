import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the last archive or restore process. */
export const LastTieringOperationStatus = {
  ArchivalInProgress: "archival-in-progress",
  ArchivalCompleted: "archival-completed",
  ArchivalFailed: "archival-failed",
  TemporaryRestoreInProgress: "temporary-restore-in-progress",
  TemporaryRestoreCompleted: "temporary-restore-completed",
  TemporaryRestoreFailed: "temporary-restore-failed",
  PermanentRestoreInProgress: "permanent-restore-in-progress",
  PermanentRestoreCompleted: "permanent-restore-completed",
  PermanentRestoreFailed: "permanent-restore-failed",
} as const;
export type LastTieringOperationStatus =
  | (typeof LastTieringOperationStatus)[keyof typeof LastTieringOperationStatus]
  | (string & {});

export const lastTieringOperationStatusSchema: EnumSchema<LastTieringOperationStatus> =
  s.enumOf<LastTieringOperationStatus>(LastTieringOperationStatus);
