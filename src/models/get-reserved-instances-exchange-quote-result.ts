import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationValueSchema, type ReservationValue } from "./reservation-value.js";
import {
  reservedInstanceReservationValueSchema,
  type ReservedInstanceReservationValue,
} from "./reserved-instance-reservation-value.js";
import { targetReservationValueSchema, type TargetReservationValue } from "./target-reservation-value.js";

export type GetReservedInstancesExchangeQuoteResult = {
  /** The currency of the transaction. */
  currencyCode?: string;
  /** If true, the exchange is valid. If false, the exchange cannot be completed. */
  isValidExchange?: boolean;
  /** The new end date of the reservation term. */
  outputReservedInstancesWillExpireAt?: Date;
  /** The total true upfront charge for the exchange. */
  paymentDue?: string;
  reservedInstanceValueRollup?: ReservationValue;
  /** The configuration of your Convertible Reserved Instances. */
  reservedInstanceValueSet?: ReservedInstanceReservationValue[];
  targetConfigurationValueRollup?: ReservationValue;
  /** The values of the target Convertible Reserved Instances. */
  targetConfigurationValueSet?: TargetReservationValue[];
  /** Describes the reason why the exchange cannot be completed. */
  validationFailureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservedInstancesExchangeQuoteResultSchema: Schema<GetReservedInstancesExchangeQuoteResult> =
  s.object<GetReservedInstancesExchangeQuoteResult>(
    {
      currencyCode: s.optional(s.string()),
      isValidExchange: s.optional(s.boolean()),
      outputReservedInstancesWillExpireAt: s.optional(s.dateTime()),
      paymentDue: s.optional(s.string()),
      reservedInstanceValueRollup: s.optional(s.lazy(() => reservationValueSchema)),
      reservedInstanceValueSet: s.optional(s.array(s.lazy(() => reservedInstanceReservationValueSchema))),
      targetConfigurationValueRollup: s.optional(s.lazy(() => reservationValueSchema)),
      targetConfigurationValueSet: s.optional(s.array(s.lazy(() => targetReservationValueSchema))),
      validationFailureReason: s.optional(s.string()),
      _keysMap: {
        currencyCode: "CurrencyCode",
        isValidExchange: "IsValidExchange",
        outputReservedInstancesWillExpireAt: "OutputReservedInstancesWillExpireAt",
        paymentDue: "PaymentDue",
        reservedInstanceValueRollup: "ReservedInstanceValueRollup",
        reservedInstanceValueSet: "ReservedInstanceValueSet",
        targetConfigurationValueRollup: "TargetConfigurationValueRollup",
        targetConfigurationValueSet: "TargetConfigurationValueSet",
        validationFailureReason: "ValidationFailureReason",
      },
    },
    { additionalProperties: s.json() },
  );
