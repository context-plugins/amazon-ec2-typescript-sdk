import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRestoreSnapshotTierRequest = {
  /** @default "RestoreSnapshotTier" */
  action?: "RestoreSnapshotTier";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the snapshot to restore. */
  snapshotId: string;
  /**
   * Specifies the number of days for which to temporarily restore an archived snapshot. Required
   * for temporary restores only. The snapshot will be automatically re-archived after this period.
   * To temporarily restore an archived snapshot, specify the number of days and omit the
   * PermanentRestore parameter or set it to false.
   */
  temporaryRestoreDays?: number;
  /**
   * Indicates whether to permanently restore an archived snapshot. To permanently restore an
   * archived snapshot, specify true and omit the RestoreSnapshotTierRequest$TemporaryRestoreDays
   * parameter.
   */
  permanentRestore?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRestoreSnapshotTierRequestSchema: Schema<ActionRestoreSnapshotTierRequest> =
  s.object<ActionRestoreSnapshotTierRequest>(
    {
      action: s.defaulted(s.literal("RestoreSnapshotTier"), "RestoreSnapshotTier"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      snapshotId: s.string(),
      temporaryRestoreDays: s.optional(s.int()),
      permanentRestore: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        snapshotId: "SnapshotId",
        temporaryRestoreDays: "TemporaryRestoreDays",
        permanentRestore: "PermanentRestore",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
