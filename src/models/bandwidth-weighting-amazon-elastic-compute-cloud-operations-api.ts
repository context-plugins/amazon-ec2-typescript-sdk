import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BandwidthWeightingAmazonElasticComputeCloudOperationsApi = {
  Default: "default",
  Vpc1: "vpc-1",
  Ebs1: "ebs-1",
} as const;
export type BandwidthWeightingAmazonElasticComputeCloudOperationsApi =
  | (typeof BandwidthWeightingAmazonElasticComputeCloudOperationsApi)[keyof typeof BandwidthWeightingAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const bandwidthWeightingAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<BandwidthWeightingAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<BandwidthWeightingAmazonElasticComputeCloudOperationsApi>(
    BandwidthWeightingAmazonElasticComputeCloudOperationsApi,
  );
