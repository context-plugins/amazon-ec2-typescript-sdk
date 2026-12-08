import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  sseTypeAmazonElasticComputeCloudOperationsApiSchema,
  type SseTypeAmazonElasticComputeCloudOperationsApi,
} from "./sse-type-amazon-elastic-compute-cloud-operations-api.js";
import { stateVolumeSchema, type StateVolume } from "./state-volume.js";
import { tagSchema, type Tag } from "./tag.js";
import { volumeAttachmentSchema, type VolumeAttachment } from "./volume-attachment.js";
import { volumeTypeVariantAyetfpSchema, type VolumeTypeVariantAyetfp } from "./volume-type-variant-ayetfp.js";

export type Volume = {
  /** The ID of the Availability Zone for the volume. */
  availabilityZoneId?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /** The ID of the source volume from which the volume copy was created. Only for volume copies. */
  sourceVolumeId?: string;
  /**
   * The number of I/O operations per second (IOPS). For gp3, io1, and io2 volumes, this represents
   * the number of IOPS that are provisioned for the volume. For gp2 volumes, this represents the
   * baseline performance of the volume and the rate at which the volume accumulates I/O credits for
   * bursting.
   */
  iops?: number;
  /** Any tags assigned to the volume. */
  tags?: Tag[];
  /** The volume type. */
  volumeType?: VolumeTypeVariantAyetfp;
  /**
   * This parameter is not returned by CreateVolume. Indicates whether the volume was created using
   * fast snapshot restore.
   */
  fastRestored?: boolean;
  /** Indicates whether Amazon EBS Multi-Attach is enabled. */
  multiAttachEnabled?: boolean;
  /** The throughput that the volume supports, in MiB/s. */
  throughput?: number;
  /** This parameter is not returned by CreateVolume. Reserved for future use. */
  sseType?: SseTypeAmazonElasticComputeCloudOperationsApi;
  operator?: OperatorResponse;
  /**
   * The Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate)
   * specified for the volume during creation, in MiB/s. If no volume initialization rate was
   * specified, the value is null.
   */
  volumeInitializationRate?: number;
  /** The Amazon Resource Name (ARN) of the volume. */
  volumeArn?: string;
  /** The ID of the Amazon Web Services account that owns the volume. */
  ownerId?: string;
  /** The ID of the volume. */
  volumeId?: string;
  /** The size of the volume, in GiBs. */
  size?: number;
  /** The snapshot from which the volume was created, if applicable. */
  snapshotId?: string;
  /** The Availability Zone for the volume. */
  availabilityZone?: string;
  /** The volume state. */
  state?: StateVolume;
  /** The time stamp when volume creation was initiated. */
  createTime?: Date;
  /** This parameter is not returned by CreateVolume. Information about the volume attachments. */
  attachments?: VolumeAttachment[];
  /** Indicates whether the volume is encrypted. */
  encrypted?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the KMS key that was used to protect the volume encryption
   * key for the volume.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeSchema: Schema<Volume> = s.object<Volume>(
  {
    availabilityZoneId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    sourceVolumeId: s.optional(s.string()),
    iops: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    volumeType: s.optional(s.lazy(() => volumeTypeVariantAyetfpSchema)),
    fastRestored: s.optional(s.boolean()),
    multiAttachEnabled: s.optional(s.boolean()),
    throughput: s.optional(s.int()),
    sseType: s.optional(s.lazy(() => sseTypeAmazonElasticComputeCloudOperationsApiSchema)),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    volumeInitializationRate: s.optional(s.int()),
    volumeArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    volumeId: s.optional(s.string()),
    size: s.optional(s.int()),
    snapshotId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVolumeSchema)),
    createTime: s.optional(s.dateTime()),
    attachments: s.optional(s.array(s.lazy(() => volumeAttachmentSchema))),
    encrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    _keysMap: {
      availabilityZoneId: "AvailabilityZoneId",
      outpostArn: "OutpostArn",
      sourceVolumeId: "SourceVolumeId",
      iops: "Iops",
      tags: "Tags",
      volumeType: "VolumeType",
      fastRestored: "FastRestored",
      multiAttachEnabled: "MultiAttachEnabled",
      throughput: "Throughput",
      sseType: "SseType",
      operator: "Operator",
      volumeInitializationRate: "VolumeInitializationRate",
      volumeArn: "VolumeArn",
      ownerId: "OwnerId",
      volumeId: "VolumeId",
      size: "Size",
      snapshotId: "SnapshotId",
      availabilityZone: "AvailabilityZone",
      state: "State",
      createTime: "CreateTime",
      attachments: "Attachments",
      encrypted: "Encrypted",
      kmsKeyId: "KmsKeyId",
    },
  },
  { additionalProperties: s.json() },
);
