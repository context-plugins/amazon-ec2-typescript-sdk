import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the account-level VPC Encryption Control configuration. */
export const StateAmazonElasticComputeCloudOperationsApi = {
  DefaultState: "default-state",
  TransitionsInProgress: "transitions-in-progress",
  TransitionsPartiallySuccessful: "transitions-partially-successful",
  TransitionsSuccessful: "transitions-successful",
  TransitionsFailed: "transitions-failed",
} as const;
export type StateAmazonElasticComputeCloudOperationsApi =
  | (typeof StateAmazonElasticComputeCloudOperationsApi)[keyof typeof StateAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const stateAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<StateAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<StateAmazonElasticComputeCloudOperationsApi>(StateAmazonElasticComputeCloudOperationsApi);
