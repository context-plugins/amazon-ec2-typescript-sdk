import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the IPAM policy. */
export const StateAmazonElasticComputeCloudIpamPolicyApi = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  ModifyInProgress: "modify-in-progress",
  ModifyComplete: "modify-complete",
  ModifyFailed: "modify-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
  IsolateInProgress: "isolate-in-progress",
  IsolateComplete: "isolate-complete",
  RestoreInProgress: "restore-in-progress",
} as const;
export type StateAmazonElasticComputeCloudIpamPolicyApi =
  | (typeof StateAmazonElasticComputeCloudIpamPolicyApi)[keyof typeof StateAmazonElasticComputeCloudIpamPolicyApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamPolicyApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamPolicyApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamPolicyApi>(StateAmazonElasticComputeCloudIpamPolicyApi);
