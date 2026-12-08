import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The market type. */
export const MarketTypeAmazonElasticComputeCloudInstancesApi = {
  Spot: "spot",
  CapacityBlock: "capacity-block",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
  OnDemand: "on-demand",
} as const;
export type MarketTypeAmazonElasticComputeCloudInstancesApi =
  | (typeof MarketTypeAmazonElasticComputeCloudInstancesApi)[keyof typeof MarketTypeAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const marketTypeAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<MarketTypeAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<MarketTypeAmazonElasticComputeCloudInstancesApi>(MarketTypeAmazonElasticComputeCloudInstancesApi);
