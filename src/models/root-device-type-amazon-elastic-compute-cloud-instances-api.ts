import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The root device type used by the AMI. The AMI can use an EBS volume or an instance store volume.
 */
export const RootDeviceTypeAmazonElasticComputeCloudInstancesApi = {
  Ebs: "ebs",
  InstanceStore: "instance-store",
} as const;
export type RootDeviceTypeAmazonElasticComputeCloudInstancesApi =
  | (typeof RootDeviceTypeAmazonElasticComputeCloudInstancesApi)[keyof typeof RootDeviceTypeAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const rootDeviceTypeAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<RootDeviceTypeAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<RootDeviceTypeAmazonElasticComputeCloudInstancesApi>(
    RootDeviceTypeAmazonElasticComputeCloudInstancesApi,
  );
