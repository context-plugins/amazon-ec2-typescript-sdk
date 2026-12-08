import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of endpoint. For more information about the types of VPC endpoints, see VPC endpoints in
 * the Amazon Web Services PrivateLink User Guide. Default: Gateway
 */
export const VpcEndpointType = {
  Interface: "Interface",
  Gateway: "Gateway",
  GatewayLoadBalancer: "GatewayLoadBalancer",
  Resource: "Resource",
  ServiceNetwork: "ServiceNetwork",
  Tunnel: "Tunnel",
} as const;
export type VpcEndpointType = (typeof VpcEndpointType)[keyof typeof VpcEndpointType] | (string & {});

export const vpcEndpointTypeSchema: EnumSchema<VpcEndpointType> = s.enumOf<VpcEndpointType>(VpcEndpointType);
