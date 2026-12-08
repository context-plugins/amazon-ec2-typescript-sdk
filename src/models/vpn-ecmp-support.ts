import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable Equal Cost Multipath Protocol support. Enabled by default. */
export const VpnEcmpSupport = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpnEcmpSupport = (typeof VpnEcmpSupport)[keyof typeof VpnEcmpSupport] | (string & {});

export const vpnEcmpSupportSchema: EnumSchema<VpnEcmpSupport> = s.enumOf<VpnEcmpSupport>(VpnEcmpSupport);
