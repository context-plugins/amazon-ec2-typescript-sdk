import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PricingDetail = {
  /** The number of reservations available for the price. */
  count?: number;
  /** The price per instance. */
  price?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingDetailSchema: Schema<PricingDetail> = s.object<PricingDetail>(
  {
    count: s.optional(s.int()),
    price: s.optional(s.float64()),
    _keysMap: {
      count: "Count",
      price: "Price",
    },
  },
  { additionalProperties: s.json() },
);
