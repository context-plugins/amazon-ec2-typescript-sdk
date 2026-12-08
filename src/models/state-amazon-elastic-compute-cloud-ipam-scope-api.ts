import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the IPAM scope. */
export const StateAmazonElasticComputeCloudIpamScopeApi = {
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
export type StateAmazonElasticComputeCloudIpamScopeApi =
  | (typeof StateAmazonElasticComputeCloudIpamScopeApi)[keyof typeof StateAmazonElasticComputeCloudIpamScopeApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamScopeApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamScopeApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamScopeApi>(StateAmazonElasticComputeCloudIpamScopeApi);
