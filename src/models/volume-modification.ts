import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modificationStateAmazonElasticComputeCloudOperationsApiSchema,
  type ModificationStateAmazonElasticComputeCloudOperationsApi,
} from "./modification-state-amazon-elastic-compute-cloud-operations-api.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import { originalVolumeTypeSchema, type OriginalVolumeType } from "./original-volume-type.js";
import { targetVolumeTypeSchema, type TargetVolumeType } from "./target-volume-type.js";

export type VolumeModification = {
  /** The ID of the volume. */
  volumeId?: string;
  /** The current modification state. */
  modificationState?: ModificationStateAmazonElasticComputeCloudOperationsApi;
  /** A status message about the modification progress or failure. */
  statusMessage?: string;
  /** The target size of the volume, in GiB. */
  targetSize?: number;
  /** The target IOPS rate of the volume. */
  targetIops?: number;
  /** The target EBS volume type of the volume. */
  targetVolumeType?: TargetVolumeType;
  /** The target throughput of the volume, in MiB/s. */
  targetThroughput?: number;
  /** The target setting for Amazon EBS Multi-Attach. */
  targetMultiAttachEnabled?: boolean;
  /** The original size of the volume, in GiB. */
  originalSize?: number;
  /** The original IOPS rate of the volume. */
  originalIops?: number;
  /** The original EBS volume type of the volume. */
  originalVolumeType?: OriginalVolumeType;
  /** The original throughput of the volume, in MiB/s. */
  originalThroughput?: number;
  /** The original setting for Amazon EBS Multi-Attach. */
  originalMultiAttachEnabled?: boolean;
  /** The modification progress, from 0 to 100 percent complete. */
  progress?: number;
  /** The modification start time. */
  startTime?: Date;
  /** The modification completion or failure time. */
  endTime?: Date;
  operator?: OperatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeModificationSchema: Schema<VolumeModification> = s.object<VolumeModification>(
  {
    volumeId: s.optional(s.string()),
    modificationState: s.optional(
      s.lazy(() => modificationStateAmazonElasticComputeCloudOperationsApiSchema),
    ),
    statusMessage: s.optional(s.string()),
    targetSize: s.optional(s.int()),
    targetIops: s.optional(s.int()),
    targetVolumeType: s.optional(s.lazy(() => targetVolumeTypeSchema)),
    targetThroughput: s.optional(s.int()),
    targetMultiAttachEnabled: s.optional(s.boolean()),
    originalSize: s.optional(s.int()),
    originalIops: s.optional(s.int()),
    originalVolumeType: s.optional(s.lazy(() => originalVolumeTypeSchema)),
    originalThroughput: s.optional(s.int()),
    originalMultiAttachEnabled: s.optional(s.boolean()),
    progress: s.optional(s.int()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    _keysMap: {
      volumeId: "VolumeId",
      modificationState: "ModificationState",
      statusMessage: "StatusMessage",
      targetSize: "TargetSize",
      targetIops: "TargetIops",
      targetVolumeType: "TargetVolumeType",
      targetThroughput: "TargetThroughput",
      targetMultiAttachEnabled: "TargetMultiAttachEnabled",
      originalSize: "OriginalSize",
      originalIops: "OriginalIops",
      originalVolumeType: "OriginalVolumeType",
      originalThroughput: "OriginalThroughput",
      originalMultiAttachEnabled: "OriginalMultiAttachEnabled",
      progress: "Progress",
      startTime: "StartTime",
      endTime: "EndTime",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
