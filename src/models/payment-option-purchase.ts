import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option for the reservation. */
export const PaymentOptionPurchase = {
  AllUpfront: "AllUpfront",
  PartialUpfront: "PartialUpfront",
  NoUpfront: "NoUpfront",
} as const;
export type PaymentOptionPurchase =
  | (typeof PaymentOptionPurchase)[keyof typeof PaymentOptionPurchase]
  | (string & {});

export const paymentOptionPurchaseSchema: EnumSchema<PaymentOptionPurchase> =
  s.enumOf<PaymentOptionPurchase>(PaymentOptionPurchase);
