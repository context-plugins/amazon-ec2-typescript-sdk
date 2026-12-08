import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Reserved Instance listing. */
export const StatusAmazonElasticComputeCloudReservedInstancesListingApi = {
  Active: "active",
  Pending: "pending",
  Cancelled: "cancelled",
  Closed: "closed",
} as const;
export type StatusAmazonElasticComputeCloudReservedInstancesListingApi =
  | (typeof StatusAmazonElasticComputeCloudReservedInstancesListingApi)[keyof typeof StatusAmazonElasticComputeCloudReservedInstancesListingApi]
  | (string & {});

export const statusAmazonElasticComputeCloudReservedInstancesListingApiSchema: EnumSchema<StatusAmazonElasticComputeCloudReservedInstancesListingApi> =
  s.enumOf<StatusAmazonElasticComputeCloudReservedInstancesListingApi>(
    StatusAmazonElasticComputeCloudReservedInstancesListingApi,
  );
