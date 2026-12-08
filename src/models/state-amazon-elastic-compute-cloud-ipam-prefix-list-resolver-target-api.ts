import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the IPAM prefix list resolver target. Valid values include
 * create-in-progress, create-complete, create-failed, modify-in-progress, modify-complete,
 * modify-failed, delete-in-progress, delete-complete, and delete-failed.
 */
export const StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  ModifyInProgress: "modify-in-progress",
  ModifyComplete: "modify-complete",
  ModifyFailed: "modify-failed",
  SyncInProgress: "sync-in-progress",
  SyncComplete: "sync-complete",
  SyncFailed: "sync-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
  IsolateInProgress: "isolate-in-progress",
  IsolateComplete: "isolate-complete",
  RestoreInProgress: "restore-in-progress",
} as const;
export type StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi =
  | (typeof StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi)[keyof typeof StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamPrefixListResolverTargetApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi>(
    StateAmazonElasticComputeCloudIpamPrefixListResolverTargetApi,
  );
