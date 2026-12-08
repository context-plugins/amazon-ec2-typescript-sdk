import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnapshotRecycleBinInfo = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The date and time when the snapshot entered the Recycle Bin. */
  recycleBinEnterTime?: Date;
  /** The date and time when the snapshot is to be permanently deleted from the Recycle Bin. */
  recycleBinExitTime?: Date;
  /** The description for the snapshot. */
  description?: string;
  /** The ID of the volume from which the snapshot was created. */
  volumeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotRecycleBinInfoSchema: Schema<SnapshotRecycleBinInfo> = s.object<SnapshotRecycleBinInfo>(
  {
    snapshotId: s.optional(s.string()),
    recycleBinEnterTime: s.optional(s.dateTime()),
    recycleBinExitTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    volumeId: s.optional(s.string()),
    _keysMap: {
      snapshotId: "SnapshotId",
      recycleBinEnterTime: "RecycleBinEnterTime",
      recycleBinExitTime: "RecycleBinExitTime",
      description: "Description",
      volumeId: "VolumeId",
    },
  },
  { additionalProperties: s.json() },
);
