import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const VirtualizationTypeAmazonElasticComputeCloudOperationsApi = {
  Hvm: "hvm",
  Paravirtual: "paravirtual",
} as const;
export type VirtualizationTypeAmazonElasticComputeCloudOperationsApi =
  | (typeof VirtualizationTypeAmazonElasticComputeCloudOperationsApi)[keyof typeof VirtualizationTypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const virtualizationTypeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<VirtualizationTypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<VirtualizationTypeAmazonElasticComputeCloudOperationsApi>(
    VirtualizationTypeAmazonElasticComputeCloudOperationsApi,
  );
