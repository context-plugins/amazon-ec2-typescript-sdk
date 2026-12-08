import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP protocol. */
export const ProtocolVariantErathj = {
  Http: "http",
  Https: "https",
  Tcp: "tcp",
} as const;
export type ProtocolVariantErathj =
  | (typeof ProtocolVariantErathj)[keyof typeof ProtocolVariantErathj]
  | (string & {});

export const protocolVariantErathjSchema: EnumSchema<ProtocolVariantErathj> =
  s.enumOf<ProtocolVariantErathj>(ProtocolVariantErathj);
