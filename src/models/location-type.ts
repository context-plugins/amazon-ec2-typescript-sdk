import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The location type. availability-zone - The Availability Zone. When you specify a location filter,
 * it must be an Availability Zone for the current Region. availability-zone-id - The AZ ID. When
 * you specify a location filter, it must be an AZ ID for the current Region. outpost - The Outpost
 * ARN. When you specify a location filter, it must be an Outpost ARN for the current Region. region
 * - The current Region. If you specify a location filter, it must match the current Region.
 */
export const LocationType = {
  Region: "region",
  AvailabilityZone: "availability-zone",
  AvailabilityZoneId: "availability-zone-id",
  Outpost: "outpost",
} as const;
export type LocationType = (typeof LocationType)[keyof typeof LocationType] | (string & {});

export const locationTypeSchema: EnumSchema<LocationType> = s.enumOf<LocationType>(LocationType);
