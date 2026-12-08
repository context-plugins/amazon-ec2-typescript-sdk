import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of route propagation. */
export const StateAmazonElasticComputeCloudRouteServerPropagationApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
} as const;
export type StateAmazonElasticComputeCloudRouteServerPropagationApi =
  | (typeof StateAmazonElasticComputeCloudRouteServerPropagationApi)[keyof typeof StateAmazonElasticComputeCloudRouteServerPropagationApi]
  | (string & {});

export const stateAmazonElasticComputeCloudRouteServerPropagationApiSchema: EnumSchema<StateAmazonElasticComputeCloudRouteServerPropagationApi> =
  s.enumOf<StateAmazonElasticComputeCloudRouteServerPropagationApi>(
    StateAmazonElasticComputeCloudRouteServerPropagationApi,
  );
