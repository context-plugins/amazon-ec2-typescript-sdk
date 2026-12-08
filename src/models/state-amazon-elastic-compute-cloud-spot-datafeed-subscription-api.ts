import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Spot Instance data feed subscription. */
export const StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi =
  | (typeof StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi)[keyof typeof StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi]
  | (string & {});

export const stateAmazonElasticComputeCloudSpotDatafeedSubscriptionApiSchema: EnumSchema<StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi> =
  s.enumOf<StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi>(
    StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi,
  );
