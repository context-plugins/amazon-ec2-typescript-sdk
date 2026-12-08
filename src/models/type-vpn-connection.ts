import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of VPN connection. */
export const TypeVpnConnection = {
  Ipsec1: "ipsec.1",
} as const;
export type TypeVpnConnection = (typeof TypeVpnConnection)[keyof typeof TypeVpnConnection] | (string & {});

export const typeVpnConnectionSchema: EnumSchema<TypeVpnConnection> =
  s.enumOf<TypeVpnConnection>(TypeVpnConnection);
