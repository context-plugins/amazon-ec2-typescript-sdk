import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The desired bandwidth specification for the VPN connection. standard supports up to 1.25 Gbps per
 * tunnel, while large supports up to 5 Gbps per tunnel. Large bandwidth is only available for VPN
 * connections attached to a transit gateway or to Cloud WAN. The default value is standard.
 */
export const TunnelBandwidth = {
  Standard: "standard",
  Large: "large",
} as const;
export type TunnelBandwidth = (typeof TunnelBandwidth)[keyof typeof TunnelBandwidth] | (string & {});

export const tunnelBandwidthSchema: EnumSchema<TunnelBandwidth> = s.enumOf<TunnelBandwidth>(TunnelBandwidth);
