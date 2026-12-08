import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable Equal Cost Multipath Protocol support. */
export const VpnEcmpSupportModifyTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpnEcmpSupportModifyTransitGatewayOptions =
  | (typeof VpnEcmpSupportModifyTransitGatewayOptions)[keyof typeof VpnEcmpSupportModifyTransitGatewayOptions]
  | (string & {});

export const vpnEcmpSupportModifyTransitGatewayOptionsSchema: EnumSchema<VpnEcmpSupportModifyTransitGatewayOptions> =
  s.enumOf<VpnEcmpSupportModifyTransitGatewayOptions>(VpnEcmpSupportModifyTransitGatewayOptions);
