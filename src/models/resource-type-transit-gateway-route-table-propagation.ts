import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource. Note that the tgw-peering resource type has been deprecated. */
export const ResourceTypeTransitGatewayRouteTablePropagation = {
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
export type ResourceTypeTransitGatewayRouteTablePropagation =
  | (typeof ResourceTypeTransitGatewayRouteTablePropagation)[keyof typeof ResourceTypeTransitGatewayRouteTablePropagation]
  | (string & {});

export const resourceTypeTransitGatewayRouteTablePropagationSchema: EnumSchema<ResourceTypeTransitGatewayRouteTablePropagation> =
  s.enumOf<ResourceTypeTransitGatewayRouteTablePropagation>(ResourceTypeTransitGatewayRouteTablePropagation);
