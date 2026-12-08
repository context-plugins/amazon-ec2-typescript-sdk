import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the EC2 Instance Connect Endpoint. */
export const StateAmazonElasticComputeCloudInstanceConnectEndpointApi = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
  UpdateInProgress: "update-in-progress",
  UpdateComplete: "update-complete",
  UpdateFailed: "update-failed",
} as const;
export type StateAmazonElasticComputeCloudInstanceConnectEndpointApi =
  | (typeof StateAmazonElasticComputeCloudInstanceConnectEndpointApi)[keyof typeof StateAmazonElasticComputeCloudInstanceConnectEndpointApi]
  | (string & {});

export const stateAmazonElasticComputeCloudInstanceConnectEndpointApiSchema: EnumSchema<StateAmazonElasticComputeCloudInstanceConnectEndpointApi> =
  s.enumOf<StateAmazonElasticComputeCloudInstanceConnectEndpointApi>(
    StateAmazonElasticComputeCloudInstanceConnectEndpointApi,
  );
