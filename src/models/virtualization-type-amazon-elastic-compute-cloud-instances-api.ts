import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The virtualization type of the instance. */
export const VirtualizationTypeAmazonElasticComputeCloudInstancesApi = {
  Hvm: "hvm",
  Paravirtual: "paravirtual",
} as const;
export type VirtualizationTypeAmazonElasticComputeCloudInstancesApi =
  | (typeof VirtualizationTypeAmazonElasticComputeCloudInstancesApi)[keyof typeof VirtualizationTypeAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const virtualizationTypeAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<VirtualizationTypeAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<VirtualizationTypeAmazonElasticComputeCloudInstancesApi>(
    VirtualizationTypeAmazonElasticComputeCloudInstancesApi,
  );
