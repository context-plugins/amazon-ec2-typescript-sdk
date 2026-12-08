import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the tenancy of the Capacity Reservation Fleet. All Capacity Reservations in the Fleet
 * inherit this tenancy. The Capacity Reservation Fleet can have one of the following tenancy
 * settings: default - The Capacity Reservation Fleet is created on hardware that is shared with
 * other Amazon Web Services accounts. dedicated - The Capacity Reservations are created on
 * single-tenant hardware that is dedicated to a single Amazon Web Services account.
 */
export const TenancyVariantZqhcoa = {
  Default: "default",
} as const;
export type TenancyVariantZqhcoa =
  | (typeof TenancyVariantZqhcoa)[keyof typeof TenancyVariantZqhcoa]
  | (string & {});

export const tenancyVariantZqhcoaSchema: EnumSchema<TenancyVariantZqhcoa> =
  s.enumOf<TenancyVariantZqhcoa>(TenancyVariantZqhcoa);
