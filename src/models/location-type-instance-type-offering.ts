import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The location type. */
export const LocationTypeInstanceTypeOffering = {
  Region: "region",
  AvailabilityZone: "availability-zone",
  AvailabilityZoneId: "availability-zone-id",
  Outpost: "outpost",
} as const;
export type LocationTypeInstanceTypeOffering =
  | (typeof LocationTypeInstanceTypeOffering)[keyof typeof LocationTypeInstanceTypeOffering]
  | (string & {});

export const locationTypeInstanceTypeOfferingSchema: EnumSchema<LocationTypeInstanceTypeOffering> =
  s.enumOf<LocationTypeInstanceTypeOffering>(LocationTypeInstanceTypeOffering);
