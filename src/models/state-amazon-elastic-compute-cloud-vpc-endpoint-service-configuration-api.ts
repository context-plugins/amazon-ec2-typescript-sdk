import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The verification state of the VPC endpoint service. Consumers of the endpoint service can use the
 * private name only when the state is verified.
 */
export const StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi = {
  PendingVerification: "pendingVerification",
  Verified: "verified",
  Failed: "failed",
} as const;
export type StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi =
  | (typeof StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi)[keyof typeof StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi]
  | (string & {});

export const stateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApiSchema: EnumSchema<StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi> =
  s.enumOf<StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi>(
    StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi,
  );
