import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type. Note that the tgw-peering resource type has been deprecated. */
export const ResourceTypeVpn = {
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
export type ResourceTypeVpn = (typeof ResourceTypeVpn)[keyof typeof ResourceTypeVpn] | (string & {});

export const resourceTypeVpnSchema: EnumSchema<ResourceTypeVpn> = s.enumOf<ResourceTypeVpn>(ResourceTypeVpn);
