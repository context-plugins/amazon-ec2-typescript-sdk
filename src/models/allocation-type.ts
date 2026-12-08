import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The usage type. used indicates that the instance capacity is in use by instances that are running
 * in the Capacity Reservation.
 */
export const AllocationType = {
  Used: "used",
  Future: "future",
  Cancelling: "cancelling",
} as const;
export type AllocationType = (typeof AllocationType)[keyof typeof AllocationType] | (string & {});

export const allocationTypeSchema: EnumSchema<AllocationType> = s.enumOf<AllocationType>(AllocationType);
