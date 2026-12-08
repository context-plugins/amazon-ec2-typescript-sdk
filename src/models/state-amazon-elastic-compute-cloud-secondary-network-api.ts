import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the secondary network. */
export const StateAmazonElasticComputeCloudSecondaryNetworkApi = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
} as const;
export type StateAmazonElasticComputeCloudSecondaryNetworkApi =
  | (typeof StateAmazonElasticComputeCloudSecondaryNetworkApi)[keyof typeof StateAmazonElasticComputeCloudSecondaryNetworkApi]
  | (string & {});

export const stateAmazonElasticComputeCloudSecondaryNetworkApiSchema: EnumSchema<StateAmazonElasticComputeCloudSecondaryNetworkApi> =
  s.enumOf<StateAmazonElasticComputeCloudSecondaryNetworkApi>(
    StateAmazonElasticComputeCloudSecondaryNetworkApi,
  );
