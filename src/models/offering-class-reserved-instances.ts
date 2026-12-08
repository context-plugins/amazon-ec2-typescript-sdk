import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The offering class of the Reserved Instance. */
export const OfferingClassReservedInstances = {
  Standard: "standard",
  Convertible: "convertible",
} as const;
export type OfferingClassReservedInstances =
  | (typeof OfferingClassReservedInstances)[keyof typeof OfferingClassReservedInstances]
  | (string & {});

export const offeringClassReservedInstancesSchema: EnumSchema<OfferingClassReservedInstances> =
  s.enumOf<OfferingClassReservedInstances>(OfferingClassReservedInstances);
