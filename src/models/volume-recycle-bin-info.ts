import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  stateVolumeRecycleBinInfoSchema,
  type StateVolumeRecycleBinInfo,
} from "./state-volume-recycle-bin-info.js";
import { volumeTypeVariantAyetfpSchema, type VolumeTypeVariantAyetfp } from "./volume-type-variant-ayetfp.js";

export type VolumeRecycleBinInfo = {
  /** The ID of the volume. */
  volumeId?: string;
  /** The volume type. */
  volumeType?: VolumeTypeVariantAyetfp;
  /** The state of the volume. */
  state?: StateVolumeRecycleBinInfo;
  /** The size of the volume, in GiB. */
  size?: number;
  /** The number of I/O operations per second (IOPS) for the volume. */
  iops?: number;
  /** The throughput that the volume supports, in MiB/s. */
  throughput?: number;
  /**
   * The ARN of the Outpost on which the volume is stored. For more information, see Amazon EBS
   * volumes on Outposts in the Amazon EBS User Guide.
   */
  outpostArn?: string;
  /** The Availability Zone for the volume. */
  availabilityZone?: string;
  /** The ID of the Availability Zone for the volume. */
  availabilityZoneId?: string;
  /** The ID of the source volume. */
  sourceVolumeId?: string;
  /** The snapshot from which the volume was created, if applicable. */
  snapshotId?: string;
  operator?: OperatorResponse;
  /** The time stamp when volume creation was initiated. */
  createTime?: Date;
  /** The date and time when the volume entered the Recycle Bin. */
  recycleBinEnterTime?: Date;
  /** The date and time when the volume is to be permanently deleted from the Recycle Bin. */
  recycleBinExitTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeRecycleBinInfoSchema: Schema<VolumeRecycleBinInfo> = s.object<VolumeRecycleBinInfo>(
  {
    volumeId: s.optional(s.string()),
    volumeType: s.optional(s.lazy(() => volumeTypeVariantAyetfpSchema)),
    state: s.optional(s.lazy(() => stateVolumeRecycleBinInfoSchema)),
    size: s.optional(s.int()),
    iops: s.optional(s.int()),
    throughput: s.optional(s.int()),
    outpostArn: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    sourceVolumeId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    createTime: s.optional(s.dateTime()),
    recycleBinEnterTime: s.optional(s.dateTime()),
    recycleBinExitTime: s.optional(s.dateTime()),
    _keysMap: {
      volumeId: "VolumeId",
      volumeType: "VolumeType",
      state: "State",
      size: "Size",
      iops: "Iops",
      throughput: "Throughput",
      outpostArn: "OutpostArn",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      sourceVolumeId: "SourceVolumeId",
      snapshotId: "SnapshotId",
      operator: "Operator",
      createTime: "CreateTime",
      recycleBinEnterTime: "RecycleBinEnterTime",
      recycleBinExitTime: "RecycleBinExitTime",
    },
  },
  { additionalProperties: s.json() },
);
