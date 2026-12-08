import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the IPAM prefix list resolver. Valid values include create-in-progress,
 * create-complete, create-failed, modify-in-progress, modify-complete, modify-failed,
 * delete-in-progress, delete-complete, and delete-failed.
 */
export const StateAmazonElasticComputeCloudIpamPrefixListResolverApi = {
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
export type StateAmazonElasticComputeCloudIpamPrefixListResolverApi =
  | (typeof StateAmazonElasticComputeCloudIpamPrefixListResolverApi)[keyof typeof StateAmazonElasticComputeCloudIpamPrefixListResolverApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamPrefixListResolverApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamPrefixListResolverApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamPrefixListResolverApi>(
    StateAmazonElasticComputeCloudIpamPrefixListResolverApi,
  );
