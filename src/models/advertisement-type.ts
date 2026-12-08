import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The advertisement type of the route. Possible values: regional - The IP address is advertised
 * from a single location (regional services such as Amazon EC2). global - The IP address is
 * advertised from multiple global locations simultaneously (global services such as Amazon
 * CloudFront).
 */
export const AdvertisementType = {
  Regional: "regional",
  Global: "global",
} as const;
export type AdvertisementType = (typeof AdvertisementType)[keyof typeof AdvertisementType] | (string & {});

export const advertisementTypeSchema: EnumSchema<AdvertisementType> =
  s.enumOf<AdvertisementType>(AdvertisementType);
