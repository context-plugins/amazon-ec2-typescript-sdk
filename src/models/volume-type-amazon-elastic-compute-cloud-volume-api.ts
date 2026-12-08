import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The volume type. This parameter can be one of the following values: General Purpose SSD: gp2 |
 * gp3 Provisioned IOPS SSD: io1 | io2 Throughput Optimized HDD: st1 Cold HDD: sc1 Magnetic:
 * standard Throughput Optimized HDD (st1) and Cold HDD (sc1) volumes can't be used as boot volumes.
 * For more information, see Amazon EBS volume types in the Amazon EBS User Guide. Default: gp2
 */
export const VolumeTypeAmazonElasticComputeCloudVolumeApi = {
  Standard: "standard",
  Io1: "io1",
  Io2: "io2",
  Gp2: "gp2",
  Sc1: "sc1",
  St1: "st1",
  Gp3: "gp3",
} as const;
export type VolumeTypeAmazonElasticComputeCloudVolumeApi =
  | (typeof VolumeTypeAmazonElasticComputeCloudVolumeApi)[keyof typeof VolumeTypeAmazonElasticComputeCloudVolumeApi]
  | (string & {});

export const volumeTypeAmazonElasticComputeCloudVolumeApiSchema: EnumSchema<VolumeTypeAmazonElasticComputeCloudVolumeApi> =
  s.enumOf<VolumeTypeAmazonElasticComputeCloudVolumeApi>(VolumeTypeAmazonElasticComputeCloudVolumeApi);
