import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Reserved Instance offering type. */
export const OfferingTypeVariantLrfedt = {
  HeavyUtilization: "Heavy Utilization",
  MediumUtilization: "Medium Utilization",
  LightUtilization: "Light Utilization",
  NoUpfront: "No Upfront",
  PartialUpfront: "Partial Upfront",
  AllUpfront: "All Upfront",
} as const;
export type OfferingTypeVariantLrfedt =
  | (typeof OfferingTypeVariantLrfedt)[keyof typeof OfferingTypeVariantLrfedt]
  | (string & {});

export const offeringTypeVariantLrfedtSchema: EnumSchema<OfferingTypeVariantLrfedt> =
  s.enumOf<OfferingTypeVariantLrfedt>(OfferingTypeVariantLrfedt);
