import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Equal Cost Multipath Protocol support is enabled. */
export const VpnEcmpSupportTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpnEcmpSupportTransitGatewayOptions =
  | (typeof VpnEcmpSupportTransitGatewayOptions)[keyof typeof VpnEcmpSupportTransitGatewayOptions]
  | (string & {});

export const vpnEcmpSupportTransitGatewayOptionsSchema: EnumSchema<VpnEcmpSupportTransitGatewayOptions> =
  s.enumOf<VpnEcmpSupportTransitGatewayOptions>(VpnEcmpSupportTransitGatewayOptions);
