import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The states of the listed Reserved Instances. */
export const StateAmazonElasticComputeCloudReservedInstancesListingApi = {
  Available: "available",
  Sold: "sold",
  Cancelled: "cancelled",
  Pending: "pending",
} as const;
export type StateAmazonElasticComputeCloudReservedInstancesListingApi =
  | (typeof StateAmazonElasticComputeCloudReservedInstancesListingApi)[keyof typeof StateAmazonElasticComputeCloudReservedInstancesListingApi]
  | (string & {});

export const stateAmazonElasticComputeCloudReservedInstancesListingApiSchema: EnumSchema<StateAmazonElasticComputeCloudReservedInstancesListingApi> =
  s.enumOf<StateAmazonElasticComputeCloudReservedInstancesListingApi>(
    StateAmazonElasticComputeCloudReservedInstancesListingApi,
  );
