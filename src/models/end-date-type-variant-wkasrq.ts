import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one of
 * the following end types: unlimited - The Capacity Reservation remains active until you explicitly
 * cancel it. Do not provide an EndDate if the EndDateType is unlimited. limited - The Capacity
 * Reservation expires automatically at a specified date and time. You must provide an EndDate value
 * if the EndDateType value is limited.
 */
export const EndDateTypeVariantWkasrq = {
  Unlimited: "unlimited",
  Limited: "limited",
} as const;
export type EndDateTypeVariantWkasrq =
  | (typeof EndDateTypeVariantWkasrq)[keyof typeof EndDateTypeVariantWkasrq]
  | (string & {});

export const endDateTypeVariantWkasrqSchema: EnumSchema<EndDateTypeVariantWkasrq> =
  s.enumOf<EndDateTypeVariantWkasrq>(EndDateTypeVariantWkasrq);
