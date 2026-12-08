import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The transport protocol used by the Client VPN endpoint. */
export const TransportProtocol = {
  Tcp: "tcp",
  Udp: "udp",
} as const;
export type TransportProtocol = (typeof TransportProtocol)[keyof typeof TransportProtocol] | (string & {});

export const transportProtocolSchema: EnumSchema<TransportProtocol> =
  s.enumOf<TransportProtocol>(TransportProtocol);
