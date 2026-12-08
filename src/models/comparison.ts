import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparison operator to use for the filter. */
export const Comparison = {
  Equals: "equals",
  In: "in",
} as const;
export type Comparison = (typeof Comparison)[keyof typeof Comparison] | (string & {});

export const comparisonSchema: EnumSchema<Comparison> = s.enumOf<Comparison>(Comparison);
