import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the IPAM. */
export const StateAmazonElasticComputeCloudIpamApi = {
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
export type StateAmazonElasticComputeCloudIpamApi =
  | (typeof StateAmazonElasticComputeCloudIpamApi)[keyof typeof StateAmazonElasticComputeCloudIpamApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamApi>(StateAmazonElasticComputeCloudIpamApi);
