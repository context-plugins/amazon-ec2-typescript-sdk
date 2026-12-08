import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the route server endpoint. */
export const StateAmazonElasticComputeCloudRouteServerEndpointApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
  Failing: "failing",
  Failed: "failed",
  DeleteFailed: "delete-failed",
} as const;
export type StateAmazonElasticComputeCloudRouteServerEndpointApi =
  | (typeof StateAmazonElasticComputeCloudRouteServerEndpointApi)[keyof typeof StateAmazonElasticComputeCloudRouteServerEndpointApi]
  | (string & {});

export const stateAmazonElasticComputeCloudRouteServerEndpointApiSchema: EnumSchema<StateAmazonElasticComputeCloudRouteServerEndpointApi> =
  s.enumOf<StateAmazonElasticComputeCloudRouteServerEndpointApi>(
    StateAmazonElasticComputeCloudRouteServerEndpointApi,
  );
