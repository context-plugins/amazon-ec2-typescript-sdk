import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the placement group. */
export const StateAmazonElasticComputeCloudPlacementGroupApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudPlacementGroupApi =
  | (typeof StateAmazonElasticComputeCloudPlacementGroupApi)[keyof typeof StateAmazonElasticComputeCloudPlacementGroupApi]
  | (string & {});

export const stateAmazonElasticComputeCloudPlacementGroupApiSchema: EnumSchema<StateAmazonElasticComputeCloudPlacementGroupApi> =
  s.enumOf<StateAmazonElasticComputeCloudPlacementGroupApi>(StateAmazonElasticComputeCloudPlacementGroupApi);
