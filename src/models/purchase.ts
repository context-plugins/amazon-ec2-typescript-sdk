import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCodePurchaseSchema, type CurrencyCodePurchase } from "./currency-code-purchase.js";
import { paymentOptionPurchaseSchema, type PaymentOptionPurchase } from "./payment-option-purchase.js";

export type Purchase = {
  /**
   * The currency in which the UpfrontPrice and HourlyPrice amounts are specified. At this time, the
   * only supported currency is USD.
   */
  currencyCode?: CurrencyCodePurchase;
  /** The duration of the reservation's term in seconds. */
  duration?: number;
  /** The IDs of the Dedicated Hosts associated with the reservation. */
  hostIdSet?: string[];
  /** The ID of the reservation. */
  hostReservationId?: string;
  /** The hourly price of the reservation per hour. */
  hourlyPrice?: string;
  /** The instance family on the Dedicated Host that the reservation can be associated with. */
  instanceFamily?: string;
  /** The payment option for the reservation. */
  paymentOption?: PaymentOptionPurchase;
  /** The upfront price of the reservation. */
  upfrontPrice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseSchema: Schema<Purchase> = s.object<Purchase>(
  {
    currencyCode: s.optional(s.lazy(() => currencyCodePurchaseSchema)),
    duration: s.optional(s.int()),
    hostIdSet: s.optional(s.array(s.string())),
    hostReservationId: s.optional(s.string()),
    hourlyPrice: s.optional(s.string()),
    instanceFamily: s.optional(s.string()),
    paymentOption: s.optional(s.lazy(() => paymentOptionPurchaseSchema)),
    upfrontPrice: s.optional(s.string()),
    _keysMap: {
      currencyCode: "CurrencyCode",
      duration: "Duration",
      hostIdSet: "HostIdSet",
      hostReservationId: "HostReservationId",
      hourlyPrice: "HourlyPrice",
      instanceFamily: "InstanceFamily",
      paymentOption: "PaymentOption",
      upfrontPrice: "UpfrontPrice",
    },
  },
  { additionalProperties: s.json() },
);
