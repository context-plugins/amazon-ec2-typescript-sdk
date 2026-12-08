import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the destination transit gateway attachment. Note that the tgw-peering resource type
 * has been deprecated. To configure metering policies for Connect, use the transport attachment
 * type.
 */
export const DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule = {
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
export type DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule =
  | (typeof DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule)[keyof typeof DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule]
  | (string & {});

export const destinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRuleSchema: EnumSchema<DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule> =
  s.enumOf<DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule>(
    DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule,
  );
