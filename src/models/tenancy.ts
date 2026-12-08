import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the tenancy of the Capacity Reservation. A Capacity Reservation can have one of the
 * following tenancy settings: default - The Capacity Reservation is created on hardware that is
 * shared with other Amazon Web Services accounts. dedicated - The Capacity Reservation is created
 * on single-tenant hardware that is dedicated to a single Amazon Web Services account.
 */
export const Tenancy = {
  Default: "default",
  Dedicated: "dedicated",
} as const;
export type Tenancy = (typeof Tenancy)[keyof typeof Tenancy] | (string & {});

export const tenancySchema: EnumSchema<Tenancy> = s.enumOf<Tenancy>(Tenancy);
