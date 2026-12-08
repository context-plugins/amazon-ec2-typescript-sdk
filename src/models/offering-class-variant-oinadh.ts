import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes whether the Reserved Instance is Standard or Convertible. */
export const OfferingClassVariantOinadh = {
  Standard: "standard",
  Convertible: "convertible",
} as const;
export type OfferingClassVariantOinadh =
  | (typeof OfferingClassVariantOinadh)[keyof typeof OfferingClassVariantOinadh]
  | (string & {});

export const offeringClassVariantOinadhSchema: EnumSchema<OfferingClassVariantOinadh> =
  s.enumOf<OfferingClassVariantOinadh>(OfferingClassVariantOinadh);
