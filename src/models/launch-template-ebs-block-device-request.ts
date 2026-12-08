import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type LaunchTemplateEbsBlockDeviceRequest = {
  /**
   * Indicates whether the EBS volume is encrypted. Encrypted volumes can only be attached to
   * instances that support Amazon EBS encryption. If you are creating a volume from a snapshot, you
   * can't specify an encryption value.
   */
  encrypted?: boolean;
  /** Indicates whether the EBS volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /**
   * The number of I/O operations per second (IOPS). For gp3, io1, and io2 volumes, this represents
   * the number of IOPS that are provisioned for the volume. For gp2 volumes, this represents the
   * baseline performance of the volume and the rate at which the volume accumulates I/O credits for
   * bursting. The following are the supported values for each volume type: gp3: 3,000 - 80,000 IOPS
   * io1: 100 - 64,000 IOPS io2: 100 - 256,000 IOPS For io2 volumes, you can achieve up to 256,000
   * IOPS on instances built on the Nitro System. On other instances, you can achieve performance up
   * to 32,000 IOPS. This parameter
   */
  iops?: number;
  /**
   * Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use
   * for EBS encryption.
   */
  kmsKeyId?: string;
  /** The ID of the snapshot. */
  snapshotId?: string;
  /**
   * The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. The
   * following are the supported volumes sizes for each volume type: gp2: 1 - 16,384 GiB gp3: 1 -
   * 65,536 GiB io1: 4 - 16,384 GiB io2: 4 - 65,536 GiB st1 and sc1: 125 - 16,384 GiB standard: 1 -
   * 1024 GiB
   */
  volumeSize?: number;
  /**
   * The volume type. For more information, see Amazon EBS volume types in the Amazon EBS User
   * Guide.
   */
  volumeType?: VolumeType;
  /**
   * The throughput to provision for a gp3 volume, with a maximum of 2,000 MiB/s. Valid Range:
   * Minimum value of 125. Maximum value of 2,000.
   */
  throughput?: number;
  /**
   * Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization
   * rate), in MiB/s, at which to download the snapshot blocks from Amazon S3 to the volume. This is
   * also known as volume initialization. Specifying a volume initialization rate ensures that the
   * volume is initialized at a predictable and consistent rate after creation. This parameter is
   * supported only for volumes created from snapshots. Omit this parameter if: You want to create
   * the volume using fast snapshot restore. You must specify a snapshot that is enabled for fast
   * snapshot restore. In this case, the vol
   */
  volumeInitializationRate?: number;
  /**
   * The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card
   * index is 0.
   */
  ebsCardIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateEbsBlockDeviceRequestSchema: Schema<LaunchTemplateEbsBlockDeviceRequest> =
  s.object<LaunchTemplateEbsBlockDeviceRequest>(
    {
      encrypted: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      iops: s.optional(s.int()),
      kmsKeyId: s.optional(s.string()),
      snapshotId: s.optional(s.string()),
      volumeSize: s.optional(s.int()),
      volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
      throughput: s.optional(s.int()),
      volumeInitializationRate: s.optional(s.int()),
      ebsCardIndex: s.optional(s.int()),
      _keysMap: {
        encrypted: "Encrypted",
        deleteOnTermination: "DeleteOnTermination",
        iops: "Iops",
        kmsKeyId: "KmsKeyId",
        snapshotId: "SnapshotId",
        volumeSize: "VolumeSize",
        volumeType: "VolumeType",
        throughput: "Throughput",
        volumeInitializationRate: "VolumeInitializationRate",
        ebsCardIndex: "EbsCardIndex",
      },
    },
    { additionalProperties: s.json() },
  );
