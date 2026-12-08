import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the conversion task. */
export const StateAmazonElasticComputeCloudInstancesApi = {
  Active: "active",
  Cancelling: "cancelling",
  Cancelled: "cancelled",
  Completed: "completed",
} as const;
export type StateAmazonElasticComputeCloudInstancesApi =
  | (typeof StateAmazonElasticComputeCloudInstancesApi)[keyof typeof StateAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const stateAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<StateAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<StateAmazonElasticComputeCloudInstancesApi>(StateAmazonElasticComputeCloudInstancesApi);
