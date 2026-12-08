import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used by the VPN session. */
export const VpnProtocol = {
  Openvpn: "openvpn",
} as const;
export type VpnProtocol = (typeof VpnProtocol)[keyof typeof VpnProtocol] | (string & {});

export const vpnProtocolSchema: EnumSchema<VpnProtocol> = s.enumOf<VpnProtocol>(VpnProtocol);
