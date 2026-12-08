import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The RPKI enforcement strength for the route. Possible values: strict - Invalid routes are
 * rejected. permissive - Invalid routes are accepted but flagged.
 */
export const RpkiStrength = {
  Strict: "strict",
  Permissive: "permissive",
} as const;
export type RpkiStrength = (typeof RpkiStrength)[keyof typeof RpkiStrength] | (string & {});

export const rpkiStrengthSchema: EnumSchema<RpkiStrength> = s.enumOf<RpkiStrength>(RpkiStrength);
