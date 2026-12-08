import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the attachment. */
export const StateAmazonElasticComputeCloudVpnGatewayApi = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
} as const;
export type StateAmazonElasticComputeCloudVpnGatewayApi =
  | (typeof StateAmazonElasticComputeCloudVpnGatewayApi)[keyof typeof StateAmazonElasticComputeCloudVpnGatewayApi]
  | (string & {});

export const stateAmazonElasticComputeCloudVpnGatewayApiSchema: EnumSchema<StateAmazonElasticComputeCloudVpnGatewayApi> =
  s.enumOf<StateAmazonElasticComputeCloudVpnGatewayApi>(StateAmazonElasticComputeCloudVpnGatewayApi);
