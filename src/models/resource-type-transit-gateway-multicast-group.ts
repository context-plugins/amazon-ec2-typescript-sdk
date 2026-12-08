import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource, for example a VPC attachment. */
export const ResourceTypeTransitGatewayMulticastGroup = {
  Vpc: "vpc",
  Vpn: "vpn",
  VpnConcentrator: "vpn-concentrator",
  DirectConnectGateway: "direct-connect-gateway",
  Connect: "connect",
  Peering: "peering",
  TgwPeering: "tgw-peering",
  NetworkFunction: "network-function",
  ClientVpn: "client-vpn",
} as const;
export type ResourceTypeTransitGatewayMulticastGroup =
  | (typeof ResourceTypeTransitGatewayMulticastGroup)[keyof typeof ResourceTypeTransitGatewayMulticastGroup]
  | (string & {});

export const resourceTypeTransitGatewayMulticastGroupSchema: EnumSchema<ResourceTypeTransitGatewayMulticastGroup> =
  s.enumOf<ResourceTypeTransitGatewayMulticastGroup>(ResourceTypeTransitGatewayMulticastGroup);
