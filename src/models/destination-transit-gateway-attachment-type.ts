import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the destination transit gateway attachment for traffic matching. Note that the
 * tgw-peering resource type has been deprecated. To configure metering policies for Connect, use
 * the transport attachment type.
 */
export const DestinationTransitGatewayAttachmentType = {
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
export type DestinationTransitGatewayAttachmentType =
  | (typeof DestinationTransitGatewayAttachmentType)[keyof typeof DestinationTransitGatewayAttachmentType]
  | (string & {});

export const destinationTransitGatewayAttachmentTypeSchema: EnumSchema<DestinationTransitGatewayAttachmentType> =
  s.enumOf<DestinationTransitGatewayAttachmentType>(DestinationTransitGatewayAttachmentType);
