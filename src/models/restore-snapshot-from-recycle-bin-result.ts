import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseTypeSchema, type SseType } from "./sse-type.js";
import {
  stateRestoreSnapshotFromRecycleBinResultSchema,
  type StateRestoreSnapshotFromRecycleBinResult,
} from "./state-restore-snapshot-from-recycle-bin-result.js";

export type RestoreSnapshotFromRecycleBinResult = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /**
   * The ARN of the Outpost on which the snapshot is stored. For more information, see Amazon EBS
   * local snapshots on Outposts in the Amazon EBS User Guide.
   */
  outpostArn?: string;
  /** The description for the snapshot. */
  description?: string;
  /** Indicates whether the snapshot is encrypted. */
  encrypted?: boolean;
  /** The ID of the Amazon Web Services account that owns the EBS snapshot. */
  ownerId?: string;
  /** The progress of the snapshot, as a percentage. */
  progress?: string;
  /** The time stamp when the snapshot was initiated. */
  startTime?: Date;
  /** The state of the snapshot. */
  state?: StateRestoreSnapshotFromRecycleBinResult;
  /** The ID of the volume that was used to create the snapshot. */
  volumeId?: string;
  /** The size of the volume, in GiB. */
  volumeSize?: number;
  /** Reserved for future use. */
  sseType?: SseType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreSnapshotFromRecycleBinResultSchema: Schema<RestoreSnapshotFromRecycleBinResult> =
  s.object<RestoreSnapshotFromRecycleBinResult>(
    {
      snapshotId: s.optional(s.string()),
      outpostArn: s.optional(s.string()),
      description: s.optional(s.string()),
      encrypted: s.optional(s.boolean()),
      ownerId: s.optional(s.string()),
      progress: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      state: s.optional(s.lazy(() => stateRestoreSnapshotFromRecycleBinResultSchema)),
      volumeId: s.optional(s.string()),
      volumeSize: s.optional(s.int()),
      sseType: s.optional(s.lazy(() => sseTypeSchema)),
      _keysMap: {
        snapshotId: "SnapshotId",
        outpostArn: "OutpostArn",
        description: "Description",
        encrypted: "Encrypted",
        ownerId: "OwnerId",
        progress: "Progress",
        startTime: "StartTime",
        state: "State",
        volumeId: "VolumeId",
        volumeSize: "VolumeSize",
        sseType: "SseType",
      },
    },
    { additionalProperties: s.json() },
  );
