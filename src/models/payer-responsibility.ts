import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payer responsibility. */
export const PayerResponsibility = {
  ServiceOwner: "ServiceOwner",
} as const;
export type PayerResponsibility =
  | (typeof PayerResponsibility)[keyof typeof PayerResponsibility]
  | (string & {});

export const payerResponsibilitySchema: EnumSchema<PayerResponsibility> =
  s.enumOf<PayerResponsibility>(PayerResponsibility);
