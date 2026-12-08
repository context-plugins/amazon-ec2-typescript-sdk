import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreSnapshotTierResult = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The date and time when the snapshot restore process started. */
  restoreStartTime?: Date;
  /**
   * For temporary restores only. The number of days for which the archived snapshot is temporarily
   * restored.
   */
  restoreDuration?: number;
  /**
   * Indicates whether the snapshot is permanently restored. true indicates a permanent restore.
   * false indicates a temporary restore.
   */
  isPermanentRestore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreSnapshotTierResultSchema: Schema<RestoreSnapshotTierResult> =
  s.object<RestoreSnapshotTierResult>(
    {
      snapshotId: s.optional(s.string()),
      restoreStartTime: s.optional(s.dateTime()),
      restoreDuration: s.optional(s.int()),
      isPermanentRestore: s.optional(s.boolean()),
      _keysMap: {
        snapshotId: "SnapshotId",
        restoreStartTime: "RestoreStartTime",
        restoreDuration: "RestoreDuration",
        isPermanentRestore: "IsPermanentRestore",
      },
    },
    { additionalProperties: s.json() },
  );
