import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The available payment option. */
export const PaymentOption = {
  AllUpfront: "AllUpfront",
  PartialUpfront: "PartialUpfront",
  NoUpfront: "NoUpfront",
} as const;
export type PaymentOption = (typeof PaymentOption)[keyof typeof PaymentOption] | (string & {});

export const paymentOptionSchema: EnumSchema<PaymentOption> = s.enumOf<PaymentOption>(PaymentOption);
