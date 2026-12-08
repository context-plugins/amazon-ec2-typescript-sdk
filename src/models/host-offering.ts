import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCodeSchema, type CurrencyCode } from "./currency-code.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";

export type HostOffering = {
  /** The currency of the offering. */
  currencyCode?: CurrencyCode;
  /** The duration of the offering (in seconds). */
  duration?: number;
  /** The hourly price of the offering. */
  hourlyPrice?: string;
  /** The instance family of the offering. */
  instanceFamily?: string;
  /** The ID of the offering. */
  offeringId?: string;
  /** The available payment option. */
  paymentOption?: PaymentOption;
  /** The upfront price of the offering. Does not apply to No Upfront offerings. */
  upfrontPrice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostOfferingSchema: Schema<HostOffering> = s.object<HostOffering>(
  {
    currencyCode: s.optional(s.lazy(() => currencyCodeSchema)),
    duration: s.optional(s.int()),
    hourlyPrice: s.optional(s.string()),
    instanceFamily: s.optional(s.string()),
    offeringId: s.optional(s.string()),
    paymentOption: s.optional(s.lazy(() => paymentOptionSchema)),
    upfrontPrice: s.optional(s.string()),
    _keysMap: {
      currencyCode: "CurrencyCode",
      duration: "Duration",
      hourlyPrice: "HourlyPrice",
      instanceFamily: "InstanceFamily",
      offeringId: "OfferingId",
      paymentOption: "PaymentOption",
      upfrontPrice: "UpfrontPrice",
    },
  },
  { additionalProperties: s.json() },
);
