import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Token state. */
export const StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
} as const;
export type StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi =
  | (typeof StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi)[keyof typeof StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi>(
    StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi,
  );
