import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the endpoint. */
export const StateAmazonElasticComputeCloudVpcEndpointApi = {
  PendingAcceptance: "PendingAcceptance",
  Pending: "Pending",
  Available: "Available",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Rejected: "Rejected",
  Failed: "Failed",
  Expired: "Expired",
  Partial: "Partial",
} as const;
export type StateAmazonElasticComputeCloudVpcEndpointApi =
  | (typeof StateAmazonElasticComputeCloudVpcEndpointApi)[keyof typeof StateAmazonElasticComputeCloudVpcEndpointApi]
  | (string & {});

export const stateAmazonElasticComputeCloudVpcEndpointApiSchema: EnumSchema<StateAmazonElasticComputeCloudVpcEndpointApi> =
  s.enumOf<StateAmazonElasticComputeCloudVpcEndpointApi>(StateAmazonElasticComputeCloudVpcEndpointApi);
