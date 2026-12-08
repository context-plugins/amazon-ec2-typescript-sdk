import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The advertisement type. Possible values: regional - The IP address is advertised from a single
 * location (regional services such as Amazon EC2). global - The IP address is advertised from
 * multiple global locations simultaneously (global services such as Amazon CloudFront).
 */
export const AdvertisementTypeIpamRouteProtectionFinding = {
  Regional: "regional",
  Global: "global",
} as const;
export type AdvertisementTypeIpamRouteProtectionFinding =
  | (typeof AdvertisementTypeIpamRouteProtectionFinding)[keyof typeof AdvertisementTypeIpamRouteProtectionFinding]
  | (string & {});

export const advertisementTypeIpamRouteProtectionFindingSchema: EnumSchema<AdvertisementTypeIpamRouteProtectionFinding> =
  s.enumOf<AdvertisementTypeIpamRouteProtectionFinding>(AdvertisementTypeIpamRouteProtectionFinding);
