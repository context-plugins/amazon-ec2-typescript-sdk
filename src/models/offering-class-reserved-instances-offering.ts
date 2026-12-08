import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If convertible it can be exchanged for Reserved Instances of the same or higher monetary value,
 * with different configurations. If standard, it is not possible to perform an exchange.
 */
export const OfferingClassReservedInstancesOffering = {
  Standard: "standard",
  Convertible: "convertible",
} as const;
export type OfferingClassReservedInstancesOffering =
  | (typeof OfferingClassReservedInstancesOffering)[keyof typeof OfferingClassReservedInstancesOffering]
  | (string & {});

export const offeringClassReservedInstancesOfferingSchema: EnumSchema<OfferingClassReservedInstancesOffering> =
  s.enumOf<OfferingClassReservedInstancesOffering>(OfferingClassReservedInstancesOffering);
