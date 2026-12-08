import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifySnapshotTierResult = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The date and time when the archive process was started. */
  tieringStartTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifySnapshotTierResultSchema: Schema<ModifySnapshotTierResult> =
  s.object<ModifySnapshotTierResult>(
    {
      snapshotId: s.optional(s.string()),
      tieringStartTime: s.optional(s.dateTime()),
      _keysMap: {
        snapshotId: "SnapshotId",
        tieringStartTime: "TieringStartTime",
      },
    },
    { additionalProperties: s.json() },
  );
