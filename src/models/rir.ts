import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Regional Internet Registry to associate with. Possible values: ripe - RIPE NCC (Europe, the
 * Middle East, and Central Asia). apnic - APNIC (Asia Pacific). arin - ARIN (North America). lacnic
 * - LACNIC (Latin America and the Caribbean).
 */
export const Rir = {
  Ripe: "ripe",
  Apnic: "apnic",
  Arin: "arin",
  Lacnic: "lacnic",
  Nicbr: "nicbr",
} as const;
export type Rir = (typeof Rir)[keyof typeof Rir] | (string & {});

export const rirSchema: EnumSchema<Rir> = s.enumOf<Rir>(Rir);
