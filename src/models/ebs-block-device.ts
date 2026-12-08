import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type EbsBlockDevice = {
  /**
   * Indicates whether the EBS volume is deleted on instance termination. For more information, see
   * Preserving Amazon EBS volumes on instance termination in the Amazon EC2 User Guide.
   */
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
  /** The ID of the snapshot. */
  snapshotId?: string;
  /**
   * The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you
   * specify a snapshot, the default is the snapshot size. You can specify a volume size that is
   * equal to or larger than the snapshot size. The following are the supported sizes for each
   * volume type: gp2: 1 - 16,384 GiB gp3: 1 - 65,536 GiB io1: 4 - 16,384 GiB io2: 4 - 65,536 GiB
   * st1 and sc1: 125 - 16,384 GiB standard: 1 - 1024 GiB
   */
  volumeSize?: number;
  /**
   * The volume type. For more information, see Amazon EBS volume types in the Amazon EBS User
   * Guide.
   */
  volumeType?: VolumeType;
  /**
   * Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use
   * for EBS encryption. This parameter is only supported on BlockDeviceMapping objects called by
   * RunInstances, RequestSpotFleet, and RequestSpotInstances.
   */
  kmsKeyId?: string;
  /**
   * The throughput that the volume supports, in MiB/s. This parameter is valid only for gp3
   * volumes. Valid Range: Minimum value of 125. Maximum value of 2,000.
   */
  throughput?: number;
  /**
   * The ARN of the Outpost on which the snapshot is stored. This parameter is not supported when
   * using CreateImage.
   */
  outpostArn?: string;
  /**
   * The Availability Zone where the EBS volume will be created (for example, us-east-1a). Either
   * AvailabilityZone or AvailabilityZoneId can be specified, but not both. If neither is specified,
   * Amazon EC2 automatically selects an Availability Zone within the Region. This parameter is not
   * supported when using CreateFleet, CreateImage, DescribeImages, RequestSpotFleet,
   * RequestSpotInstances, and RunInstances.
   */
  availabilityZone?: string;
  /**
   * Indicates whether the encryption state of an EBS volume is changed while being restored from a
   * backing snapshot. The effect of setting the encryption state to true depends on the volume
   * origin (new or from a snapshot), starting encryption state, ownership, and whether encryption
   * by default is enabled. For more information, see Amazon EBS encryption in the Amazon EBS User
   * Guide. In no case can you remove encryption from an encrypted volume. Encrypted volumes can
   * only be attached to instances that support Amazon EBS encryption. For more information, see
   * Supported instance types. This parameter i
   */
  encrypted?: boolean;
  /**
   * Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization
   * rate), in MiB/s, at which to download the snapshot blocks from Amazon S3 to the volume. This is
   * also known as volume initialization. Specifying a volume initialization rate ensures that the
   * volume is initialized at a predictable and consistent rate after creation. For more
   * information, see Initialize Amazon EBS volumes in the Amazon EC2 User Guide. This parameter is
   * supported only for volumes created from snapshots. Omit this parameter if: You want to create
   * the volume using fast snapshot restore. You mu
   */
  volumeInitializationRate?: number;
  /**
   * The ID of the Availability Zone where the EBS volume will be created (for example, use1-az1).
   * Either AvailabilityZone or AvailabilityZoneId can be specified, but not both. If neither is
   * specified, Amazon EC2 automatically selects an Availability Zone within the Region. This
   * parameter is not supported when using CreateFleet, CreateImage, DescribeImages,
   * RequestSpotFleet, RequestSpotInstances, and RunInstances.
   */
  availabilityZoneId?: string;
  /**
   * The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card
   * index is 0.
   */
  ebsCardIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsBlockDeviceSchema: Schema<EbsBlockDevice> = s.object<EbsBlockDevice>(
  {
    deleteOnTermination: s.optional(s.boolean()),
    iops: s.optional(s.int()),
    snapshotId: s.optional(s.string()),
    volumeSize: s.optional(s.int()),
    volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
    kmsKeyId: s.optional(s.string()),
    throughput: s.optional(s.int()),
    outpostArn: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    encrypted: s.optional(s.boolean()),
    volumeInitializationRate: s.optional(s.int()),
    availabilityZoneId: s.optional(s.string()),
    ebsCardIndex: s.optional(s.int()),
    _keysMap: {
      deleteOnTermination: "DeleteOnTermination",
      iops: "Iops",
      snapshotId: "SnapshotId",
      volumeSize: "VolumeSize",
      volumeType: "VolumeType",
      kmsKeyId: "KmsKeyId",
      throughput: "Throughput",
      outpostArn: "OutpostArn",
      availabilityZone: "AvailabilityZone",
      encrypted: "Encrypted",
      volumeInitializationRate: "VolumeInitializationRate",
      availabilityZoneId: "AvailabilityZoneId",
      ebsCardIndex: "EbsCardIndex",
    },
  },
  { additionalProperties: s.json() },
);
