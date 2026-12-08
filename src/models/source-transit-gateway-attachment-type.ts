import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the source transit gateway attachment for traffic matching. Note that the tgw-peering
 * resource type has been deprecated. To configure metering policies for Connect, use the transport
 * attachment type.
 */
export const SourceTransitGatewayAttachmentType = {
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
export type SourceTransitGatewayAttachmentType =
  | (typeof SourceTransitGatewayAttachmentType)[keyof typeof SourceTransitGatewayAttachmentType]
  | (string & {});

export const sourceTransitGatewayAttachmentTypeSchema: EnumSchema<SourceTransitGatewayAttachmentType> =
  s.enumOf<SourceTransitGatewayAttachmentType>(SourceTransitGatewayAttachmentType);
