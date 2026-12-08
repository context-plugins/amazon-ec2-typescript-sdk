import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The transport protocol to be used by the VPN session. Default value: udp */
export const TransportProtocolVariantYsdnvu = {
  Tcp: "tcp",
  Udp: "udp",
} as const;
export type TransportProtocolVariantYsdnvu =
  | (typeof TransportProtocolVariantYsdnvu)[keyof typeof TransportProtocolVariantYsdnvu]
  | (string & {});

export const transportProtocolVariantYsdnvuSchema: EnumSchema<TransportProtocolVariantYsdnvu> =
  s.enumOf<TransportProtocolVariantYsdnvu>(TransportProtocolVariantYsdnvu);
