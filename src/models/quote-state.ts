import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the cancellation quote. Possible values include pending, active, and expired. */
export const QuoteState = {
  Pending: "pending",
  Active: "active",
  Expired: "expired",
} as const;
export type QuoteState = (typeof QuoteState)[keyof typeof QuoteState] | (string & {});

export const quoteStateSchema: EnumSchema<QuoteState> = s.enumOf<QuoteState>(QuoteState);
