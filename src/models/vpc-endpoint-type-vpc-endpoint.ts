import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of endpoint. For more information about the types of VPC endpoints, see VPC endpoints in
 * the Amazon Web Services PrivateLink User Guide.
 */
export const VpcEndpointTypeVpcEndpoint = {
  Interface: "Interface",
  Gateway: "Gateway",
  GatewayLoadBalancer: "GatewayLoadBalancer",
  Resource: "Resource",
  ServiceNetwork: "ServiceNetwork",
  Tunnel: "Tunnel",
} as const;
export type VpcEndpointTypeVpcEndpoint =
  | (typeof VpcEndpointTypeVpcEndpoint)[keyof typeof VpcEndpointTypeVpcEndpoint]
  | (string & {});

export const vpcEndpointTypeVpcEndpointSchema: EnumSchema<VpcEndpointTypeVpcEndpoint> =
  s.enumOf<VpcEndpointTypeVpcEndpoint>(VpcEndpointTypeVpcEndpoint);
