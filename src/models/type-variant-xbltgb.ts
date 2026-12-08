import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Spot Instance request type. Default: one-time */
export const TypeVariantXbltgb = {
  OneTime: "one-time",
  Persistent: "persistent",
} as const;
export type TypeVariantXbltgb = (typeof TypeVariantXbltgb)[keyof typeof TypeVariantXbltgb] | (string & {});

export const typeVariantXbltgbSchema: EnumSchema<TypeVariantXbltgb> =
  s.enumOf<TypeVariantXbltgb>(TypeVariantXbltgb);
