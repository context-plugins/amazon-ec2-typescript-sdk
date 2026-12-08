import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol to use for the health check. Valid values: http | https. */
export const ProtocolVariantPylpxm = {
  Http: "http",
  Https: "https",
} as const;
export type ProtocolVariantPylpxm =
  | (typeof ProtocolVariantPylpxm)[keyof typeof ProtocolVariantPylpxm]
  | (string & {});

export const protocolVariantPylpxmSchema: EnumSchema<ProtocolVariantPylpxm> =
  s.enumOf<ProtocolVariantPylpxm>(ProtocolVariantPylpxm);
