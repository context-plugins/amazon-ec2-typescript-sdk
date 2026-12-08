import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the attachment. For an internet gateway, the state is available when
 * attached to a VPC; otherwise, this value is not returned.
 */
export const StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
} as const;
export type StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi =
  | (typeof StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi)[keyof typeof StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi]
  | (string & {});

export const stateAmazonElasticComputeCloudEgressOnlyInternetGatewayApiSchema: EnumSchema<StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi> =
  s.enumOf<StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi>(
    StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi,
  );
