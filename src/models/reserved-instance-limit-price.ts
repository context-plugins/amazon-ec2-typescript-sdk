import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeReservedInstanceLimitPriceSchema,
  type CurrencyCodeReservedInstanceLimitPrice,
} from "./currency-code-reserved-instance-limit-price.js";

export type ReservedInstanceLimitPrice = {
  /**
   * Used for Reserved Instance Marketplace offerings. Specifies the limit price on the total order
   * (instanceCount * price).
   */
  amount?: number;
  /**
   * The currency in which the limitPrice amount is specified. At this time, the only supported
   * currency is USD.
   */
  currencyCode?: CurrencyCodeReservedInstanceLimitPrice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstanceLimitPriceSchema: Schema<ReservedInstanceLimitPrice> =
  s.object<ReservedInstanceLimitPrice>(
    {
      amount: s.optional(s.float64()),
      currencyCode: s.optional(s.lazy(() => currencyCodeReservedInstanceLimitPriceSchema)),
      _keysMap: {
        amount: "Amount",
        currencyCode: "CurrencyCode",
      },
    },
    { additionalProperties: s.json() },
  );
