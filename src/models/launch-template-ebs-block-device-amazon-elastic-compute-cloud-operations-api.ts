import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeVariantAyetfpSchema, type VolumeTypeVariantAyetfp } from "./volume-type-variant-ayetfp.js";

export type LaunchTemplateEbsBlockDeviceAmazonElasticComputeCloudOperationsApi = {
  /** Indicates whether the EBS volume is encrypted. */
  encrypted?: boolean;
  /** Indicates whether the EBS volume is deleted on instance termination. */
  deleteOnTermination?: boolean;
  /** The number of I/O operations per second (IOPS) that the volume supports. */
  iops?: number;
  /**
   * Identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to use
   * for EBS encryption.
   */
  kmsKeyId?: string;
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The size of the volume, in GiB. */
  volumeSize?: number;
  /** The volume type. */
  volumeType?: VolumeTypeVariantAyetfp;
  /** The throughput that the volume supports, in MiB/s. */
  throughput?: number;
  /**
   * The Amazon EBS Provisioned Rate for Volume Initialization (volume initialization rate)
   * specified for the volume, in MiB/s. If no volume initialization rate was specified, the value
   * is null.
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

export const launchTemplateEbsBlockDeviceAmazonElasticComputeCloudOperationsApiSchema: Schema<LaunchTemplateEbsBlockDeviceAmazonElasticComputeCloudOperationsApi> =
  s.object<LaunchTemplateEbsBlockDeviceAmazonElasticComputeCloudOperationsApi>(
    {
      encrypted: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      iops: s.optional(s.int()),
      kmsKeyId: s.optional(s.string()),
      snapshotId: s.optional(s.string()),
      volumeSize: s.optional(s.int()),
      volumeType: s.optional(s.lazy(() => volumeTypeVariantAyetfpSchema)),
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
