import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type for the transit gateway policy table association. */
export const ResourceTypeTransitGatewayPolicyTableAssociation = {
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
export type ResourceTypeTransitGatewayPolicyTableAssociation =
  | (typeof ResourceTypeTransitGatewayPolicyTableAssociation)[keyof typeof ResourceTypeTransitGatewayPolicyTableAssociation]
  | (string & {});

export const resourceTypeTransitGatewayPolicyTableAssociationSchema: EnumSchema<ResourceTypeTransitGatewayPolicyTableAssociation> =
  s.enumOf<ResourceTypeTransitGatewayPolicyTableAssociation>(
    ResourceTypeTransitGatewayPolicyTableAssociation,
  );
