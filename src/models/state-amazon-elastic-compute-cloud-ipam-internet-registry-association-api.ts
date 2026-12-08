import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the internet registry association. Valid values: pending-activation | pending-enable
 * | create-in-progress | create-failed | enable-in-progress | enable-complete | enable-failed |
 * delete-in-progress | delete-complete | delete-failed.
 */
export const StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi = {
  PendingEnable: "pending-enable",
  CreateInProgress: "create-in-progress",
  CreateFailed: "create-failed",
  EnableInProgress: "enable-in-progress",
  EnableComplete: "enable-complete",
  EnableFailed: "enable-failed",
  DisableInProgress: "disable-in-progress",
  DisableComplete: "disable-complete",
  DisableFailed: "disable-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
} as const;
export type StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi =
  | (typeof StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi)[keyof typeof StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamInternetRegistryAssociationApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi>(
    StateAmazonElasticComputeCloudIpamInternetRegistryAssociationApi,
  );
