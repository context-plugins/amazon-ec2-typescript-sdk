import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeHostReservationSchema,
  type CurrencyCodeHostReservation,
} from "./currency-code-host-reservation.js";
import {
  paymentOptionHostReservationSchema,
  type PaymentOptionHostReservation,
} from "./payment-option-host-reservation.js";
import { stateHostReservationSchema, type StateHostReservation } from "./state-host-reservation.js";
import { tagSchema, type Tag } from "./tag.js";

export type HostReservation = {
  /** The number of Dedicated Hosts the reservation is associated with. */
  count?: number;
  /**
   * The currency in which the upfrontPrice and hourlyPrice amounts are specified. At this time, the
   * only supported currency is USD.
   */
  currencyCode?: CurrencyCodeHostReservation;
  /**
   * The length of the reservation's term, specified in seconds. Can be 31536000 (1 year) | 94608000
   * (3 years).
   */
  duration?: number;
  /** The date and time that the reservation ends. */
  end?: Date;
  /** The IDs of the Dedicated Hosts associated with the reservation. */
  hostIdSet?: string[];
  /** The ID of the reservation that specifies the associated Dedicated Hosts. */
  hostReservationId?: string;
  /** The hourly price of the reservation. */
  hourlyPrice?: string;
  /**
   * The instance family of the Dedicated Host Reservation. The instance family on the Dedicated
   * Host must be the same in order for it to benefit from the reservation.
   */
  instanceFamily?: string;
  /**
   * The ID of the reservation. This remains the same regardless of which Dedicated Hosts are
   * associated with it.
   */
  offeringId?: string;
  /** The payment option selected for this reservation. */
  paymentOption?: PaymentOptionHostReservation;
  /** The date and time that the reservation started. */
  start?: Date;
  /** The state of the reservation. */
  state?: StateHostReservation;
  /** The upfront price of the reservation. */
  upfrontPrice?: string;
  /** Any tags assigned to the Dedicated Host Reservation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostReservationSchema: Schema<HostReservation> = s.object<HostReservation>(
  {
    count: s.optional(s.int()),
    currencyCode: s.optional(s.lazy(() => currencyCodeHostReservationSchema)),
    duration: s.optional(s.int()),
    end: s.optional(s.dateTime()),
    hostIdSet: s.optional(s.array(s.string())),
    hostReservationId: s.optional(s.string()),
    hourlyPrice: s.optional(s.string()),
    instanceFamily: s.optional(s.string()),
    offeringId: s.optional(s.string()),
    paymentOption: s.optional(s.lazy(() => paymentOptionHostReservationSchema)),
    start: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateHostReservationSchema)),
    upfrontPrice: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      count: "Count",
      currencyCode: "CurrencyCode",
      duration: "Duration",
      end: "End",
      hostIdSet: "HostIdSet",
      hostReservationId: "HostReservationId",
      hourlyPrice: "HourlyPrice",
      instanceFamily: "InstanceFamily",
      offeringId: "OfferingId",
      paymentOption: "PaymentOption",
      start: "Start",
      state: "State",
      upfrontPrice: "UpfrontPrice",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
