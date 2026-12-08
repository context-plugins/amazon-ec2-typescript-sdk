import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptReservedInstancesExchangeQuoteResult = {
  /** The ID of the successful exchange. */
  exchangeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptReservedInstancesExchangeQuoteResultSchema: Schema<AcceptReservedInstancesExchangeQuoteResult> =
  s.object<AcceptReservedInstancesExchangeQuoteResult>(
    {
      exchangeId: s.optional(s.string()),
      _keysMap: {
        exchangeId: "ExchangeId",
      },
    },
    { additionalProperties: s.json() },
  );
