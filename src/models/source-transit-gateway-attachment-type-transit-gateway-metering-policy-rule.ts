import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the source transit gateway attachment. Note that the tgw-peering resource type has
 * been deprecated. To configure metering policies for Connect, use the transport attachment type.
 */
export const SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule = {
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
export type SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule =
  | (typeof SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule)[keyof typeof SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule]
  | (string & {});

export const sourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRuleSchema: EnumSchema<SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule> =
  s.enumOf<SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule>(
    SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule,
  );
