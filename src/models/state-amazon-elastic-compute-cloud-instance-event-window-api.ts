import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the event window. */
export const StateAmazonElasticComputeCloudInstanceEventWindowApi = {
  Creating: "creating",
  Deleting: "deleting",
  Active: "active",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudInstanceEventWindowApi =
  | (typeof StateAmazonElasticComputeCloudInstanceEventWindowApi)[keyof typeof StateAmazonElasticComputeCloudInstanceEventWindowApi]
  | (string & {});

export const stateAmazonElasticComputeCloudInstanceEventWindowApiSchema: EnumSchema<StateAmazonElasticComputeCloudInstanceEventWindowApi> =
  s.enumOf<StateAmazonElasticComputeCloudInstanceEventWindowApi>(
    StateAmazonElasticComputeCloudInstanceEventWindowApi,
  );
