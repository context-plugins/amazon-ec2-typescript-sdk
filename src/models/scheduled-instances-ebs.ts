import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledInstancesEbs = {
  /** Indicates whether the volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /**
   * Indicates whether the volume is encrypted. You can attached encrypted volumes only to instances
   * that support them.
   */
  encrypted?: boolean;
  /** The number of I/O operations per second (IOPS) to provision for a gp3, io1, or io2 volume. */
  iops?: number;
  /** The ID of the snapshot. */
  snapshotId?: string;
  /**
   * The size of the volume, in GiB. Default: If you're creating the volume from a snapshot and
   * don't specify a volume size, the default is the snapshot size.
   */
  volumeSize?: number;
  /** The volume type. Default: gp2 */
  volumeType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesEbsSchema: Schema<ScheduledInstancesEbs> = s.object<ScheduledInstancesEbs>(
  {
    deleteOnTermination: s.optional(s.boolean()),
    encrypted: s.optional(s.boolean()),
    iops: s.optional(s.int()),
    snapshotId: s.optional(s.string()),
    volumeSize: s.optional(s.int()),
    volumeType: s.optional(s.string()),
    _keysMap: {
      deleteOnTermination: "DeleteOnTermination",
      encrypted: "Encrypted",
      iops: "Iops",
      snapshotId: "SnapshotId",
      volumeSize: "VolumeSize",
      volumeType: "VolumeType",
    },
  },
  { additionalProperties: s.json() },
);
