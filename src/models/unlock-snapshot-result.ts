import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnlockSnapshotResult = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unlockSnapshotResultSchema: Schema<UnlockSnapshotResult> = s.object<UnlockSnapshotResult>(
  {
    snapshotId: s.optional(s.string()),
    _keysMap: {
      snapshotId: "SnapshotId",
    },
  },
  { additionalProperties: s.json() },
);
