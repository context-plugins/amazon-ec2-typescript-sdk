import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one of
 * the following end types: unlimited - The Capacity Reservation remains active until you explicitly
 * cancel it. Do not provide an EndDate value if EndDateType is unlimited. limited - The Capacity
 * Reservation expires automatically at a specified date and time. You must provide an EndDate value
 * if EndDateType is limited.
 */
export const EndDateTypeVariantGeceun = {
  Unlimited: "unlimited",
  Limited: "limited",
} as const;
export type EndDateTypeVariantGeceun =
  | (typeof EndDateTypeVariantGeceun)[keyof typeof EndDateTypeVariantGeceun]
  | (string & {});

export const endDateTypeVariantGeceunSchema: EnumSchema<EndDateTypeVariantGeceun> =
  s.enumOf<EndDateTypeVariantGeceun>(EndDateTypeVariantGeceun);
