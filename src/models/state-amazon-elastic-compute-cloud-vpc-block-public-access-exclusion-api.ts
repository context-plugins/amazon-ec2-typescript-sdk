import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the exclusion. */
export const StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  UpdateInProgress: "update-in-progress",
  UpdateComplete: "update-complete",
  UpdateFailed: "update-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DisableInProgress: "disable-in-progress",
  DisableComplete: "disable-complete",
} as const;
export type StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi =
  | (typeof StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi)[keyof typeof StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi]
  | (string & {});

export const stateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApiSchema: EnumSchema<StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi> =
  s.enumOf<StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi>(
    StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi,
  );
