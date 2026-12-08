import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type EbsBlockDeviceResponse = {
  /** Indicates whether the volume is encrypted. */
  encrypted?: boolean;
  /** Indicates whether the volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /**
   * The number of I/O operations per second (IOPS). For gp3, io1, and io2 volumes, this represents
   * the number of IOPS that are provisioned for the volume. For gp2 volumes, this represents the
   * baseline performance of the volume and the rate at which the volume accumulates I/O credits for
   * bursting.
   */
  iops?: number;
  /** The throughput that the volume supports, in MiB/s. */
  throughput?: number;
  /**
   * Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use
   * for EBS encryption.
   */
  kmsKeyId?: string;
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The size of the volume, in GiBs. */
  volumeSize?: number;
  /**
   * The volume type. For more information, see Amazon EBS volume types in the Amazon EBS User
   * Guide.
   */
  volumeType?: VolumeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsBlockDeviceResponseSchema: Schema<EbsBlockDeviceResponse> = s.object<EbsBlockDeviceResponse>(
  {
    encrypted: s.optional(s.boolean()),
    deleteOnTermination: s.optional(s.boolean()),
    iops: s.optional(s.int()),
    throughput: s.optional(s.int()),
    kmsKeyId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    volumeSize: s.optional(s.int()),
    volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
    _keysMap: {
      encrypted: "Encrypted",
      deleteOnTermination: "DeleteOnTermination",
      iops: "Iops",
      throughput: "Throughput",
      kmsKeyId: "KmsKeyId",
      snapshotId: "SnapshotId",
      volumeSize: "VolumeSize",
      volumeType: "VolumeType",
    },
  },
  { additionalProperties: s.json() },
);
