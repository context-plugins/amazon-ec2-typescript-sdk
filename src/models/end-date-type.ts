import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one of
 * the following end types: unlimited - The Capacity Reservation remains active until you explicitly
 * cancel it. limited - The Capacity Reservation expires automatically at a specified date and time.
 */
export const EndDateType = {
  Unlimited: "unlimited",
  Limited: "limited",
} as const;
export type EndDateType = (typeof EndDateType)[keyof typeof EndDateType] | (string & {});

export const endDateTypeSchema: EnumSchema<EndDateType> = s.enumOf<EndDateType>(EndDateType);
