import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The capacity market to score. */
export const MarketTypeAmazonElasticComputeCloudOperationsApi = {
  OnDemand: "on-demand",
  Spot: "spot",
} as const;
export type MarketTypeAmazonElasticComputeCloudOperationsApi =
  | (typeof MarketTypeAmazonElasticComputeCloudOperationsApi)[keyof typeof MarketTypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const marketTypeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<MarketTypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<MarketTypeAmazonElasticComputeCloudOperationsApi>(
    MarketTypeAmazonElasticComputeCloudOperationsApi,
  );
