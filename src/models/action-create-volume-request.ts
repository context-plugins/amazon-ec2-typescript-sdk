import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorRequestSchema, type OperatorRequest } from "./operator-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  volumeTypeAmazonElasticComputeCloudVolumeApiSchema,
  type VolumeTypeAmazonElasticComputeCloudVolumeApi,
} from "./volume-type-amazon-elastic-compute-cloud-volume-api.js";

export type ActionCreateVolumeRequest = {
  /** @default "CreateVolume" */
  action?: "CreateVolume";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ID of the Availability Zone in which to create the volume. For example, us-east-1a. Either
   * AvailabilityZone or AvailabilityZoneId must be specified, but not both.
   */
  availabilityZone?: string;
  /**
   * The ID of the Availability Zone in which to create the volume. For example, use1-az1. Either
   * AvailabilityZone or AvailabilityZoneId must be specified, but not both.
   */
  availabilityZoneId?: string;
  /**
   * Indicates whether the volume should be encrypted. The effect of setting the encryption state to
   * true depends on the volume origin (new or from a snapshot), starting encryption state,
   * ownership, and whether encryption by default is enabled. For more information, see Encryption
   * by default in the Amazon EBS User Guide. Encrypted Amazon EBS volumes must be attached to
   * instances that support Amazon EBS encryption. For more information, see Supported instance
   * types.
   */
  encrypted?: boolean;
  /**
   * The number of I/O operations per second (IOPS) to provision for the volume. Required for io1
   * and io2 volumes. Optional for gp3 volumes. Omit for all other volume types. Valid ranges: gp3:
   * 3,000 (default) - 80,000 IOPS io1: 100 - 64,000 IOPS io2: 100 - 256,000 IOPS Instances built on
   * the Nitro System can support up to 256,000 IOPS. Other instances can support up to 32,000 IOPS.
   */
  iops?: number;
  /**
   * The identifier of the KMS key to use for Amazon EBS encryption. If this parameter is not
   * specified, your KMS key for Amazon EBS is used. If KmsKeyId is specified, the encrypted state
   * must be true. You can specify the KMS key using any of the following: Key ID. For example,
   * 1234abcd-12ab-34cd-56ef-1234567890ab. Key alias. For example, alias/ExampleAlias. Key ARN. For
   * example, arn:aws:kms:us-east-1:012345678910:key/1234abcd-12ab-34cd-56ef-1234567890ab. Alias
   * ARN. For example, arn:aws:kms:us-east-1:012345678910:alias/ExampleAlias. Amazon Web Services
   * authenticates the KMS key asynchronously. Ther
   */
  kmsKeyId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Outpost on which to create the volume. If you intend to
   * use a volume with an instance running on an outpost, then you must create the volume on the
   * same outpost as the instance. You can't use a volume created in an Amazon Web Services Region
   * with an instance on an Amazon Web Services outpost, or the other way around.
   */
  outpostArn?: string;
  /**
   * The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you
   * specify a snapshot, the default is the snapshot size, and you can specify a volume size that is
   * equal to or larger than the snapshot size. Valid sizes: gp2: 1 - 16,384 GiB gp3: 1 - 65,536 GiB
   * io1: 4 - 16,384 GiB io2: 4 - 65,536 GiB st1 and sc1: 125 - 16,384 GiB standard: 1 - 1024 GiB
   */
  size?: number;
  /**
   * The snapshot from which to create the volume. You must specify either a snapshot ID or a volume
   * size.
   */
  snapshotId?: string;
  /**
   * The volume type. This parameter can be one of the following values: General Purpose SSD: gp2 |
   * gp3 Provisioned IOPS SSD: io1 | io2 Throughput Optimized HDD: st1 Cold HDD: sc1 Magnetic:
   * standard Throughput Optimized HDD (st1) and Cold HDD (sc1) volumes can't be used as boot
   * volumes. For more information, see Amazon EBS volume types in the Amazon EBS User Guide.
   * Default: gp2
   */
  volumeType?: VolumeTypeAmazonElasticComputeCloudVolumeApi;
  /** The tags to apply to the volume during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * Indicates whether to enable Amazon EBS Multi-Attach. If you enable Multi-Attach, you can attach
   * the volume to up to 16 Instances built on the Nitro System in the same Availability Zone. This
   * parameter is supported with io1 and io2 volumes only. For more information, see Amazon EBS
   * Multi-Attach in the Amazon EBS User Guide.
   */
  multiAttachEnabled?: boolean;
  /**
   * The throughput to provision for the volume, in MiB/s. Supported for gp3 volumes only. Omit for
   * all other volume types. Valid Range: 125 - 2000 MiB/s
   */
  throughput?: number;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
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
  operator?: OperatorRequest;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVolumeRequestSchema: Schema<ActionCreateVolumeRequest> =
  s.object<ActionCreateVolumeRequest>(
    {
      action: s.defaulted(s.literal("CreateVolume"), "CreateVolume"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      encrypted: s.optional(s.boolean()),
      iops: s.optional(s.int()),
      kmsKeyId: s.optional(s.string()),
      outpostArn: s.optional(s.string()),
      size: s.optional(s.int()),
      snapshotId: s.optional(s.string()),
      volumeType: s.optional(s.lazy(() => volumeTypeAmazonElasticComputeCloudVolumeApiSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      multiAttachEnabled: s.optional(s.boolean()),
      throughput: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      volumeInitializationRate: s.optional(s.int()),
      operator: s.optional(s.lazy(() => operatorRequestSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        encrypted: "Encrypted",
        iops: "Iops",
        kmsKeyId: "KmsKeyId",
        outpostArn: "OutpostArn",
        size: "Size",
        snapshotId: "SnapshotId",
        volumeType: "VolumeType",
        tagSpecifications: "TagSpecifications",
        multiAttachEnabled: "MultiAttachEnabled",
        throughput: "Throughput",
        clientToken: "ClientToken",
        volumeInitializationRate: "VolumeInitializationRate",
        operator: "Operator",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
