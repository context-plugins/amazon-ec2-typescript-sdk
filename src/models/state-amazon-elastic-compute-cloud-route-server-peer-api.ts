import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the route server peer. */
export const StateAmazonElasticComputeCloudRouteServerPeerApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
  Failing: "failing",
  Failed: "failed",
} as const;
export type StateAmazonElasticComputeCloudRouteServerPeerApi =
  | (typeof StateAmazonElasticComputeCloudRouteServerPeerApi)[keyof typeof StateAmazonElasticComputeCloudRouteServerPeerApi]
  | (string & {});

export const stateAmazonElasticComputeCloudRouteServerPeerApiSchema: EnumSchema<StateAmazonElasticComputeCloudRouteServerPeerApi> =
  s.enumOf<StateAmazonElasticComputeCloudRouteServerPeerApi>(
    StateAmazonElasticComputeCloudRouteServerPeerApi,
  );
