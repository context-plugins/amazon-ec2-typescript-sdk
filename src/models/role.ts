import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify one of the following: odcr-owner - If you are the Capacity Reservation owner, specify
 * this value to view requests that you have initiated. Not supported with the requested-by filter.
 * unused-reservation-billing-owner - If you are the consumer account, specify this value to view
 * requests that have been sent to you. Not supported with the unused-reservation-billing-owner
 * filter.
 */
export const Role = {
  OdcrOwner: "odcr-owner",
  UnusedReservationBillingOwner: "unused-reservation-billing-owner",
} as const;
export type Role = (typeof Role)[keyof typeof Role] | (string & {});

export const roleSchema: EnumSchema<Role> = s.enumOf<Role>(Role);
