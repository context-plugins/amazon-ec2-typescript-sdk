import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Reserved Instance offering type. If you are using tools that predate the 2011-11-01 API
 * version, you only have access to the Medium Utilization Reserved Instance offering type.
 */
export const OfferingType = {
  HeavyUtilization: "Heavy Utilization",
  MediumUtilization: "Medium Utilization",
  LightUtilization: "Light Utilization",
  NoUpfront: "No Upfront",
  PartialUpfront: "Partial Upfront",
  AllUpfront: "All Upfront",
} as const;
export type OfferingType = (typeof OfferingType)[keyof typeof OfferingType] | (string & {});

export const offeringTypeSchema: EnumSchema<OfferingType> = s.enumOf<OfferingType>(OfferingType);
