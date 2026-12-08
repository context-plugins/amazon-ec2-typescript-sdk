import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReservationValue = {
  /** The hourly rate of the reservation. */
  hourlyPrice?: string;
  /**
   * The balance of the total value (the sum of remainingUpfrontValue + hourlyPrice * number of
   * hours remaining).
   */
  remainingTotalValue?: string;
  /** The remaining upfront cost of the reservation. */
  remainingUpfrontValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationValueSchema: Schema<ReservationValue> = s.object<ReservationValue>(
  {
    hourlyPrice: s.optional(s.string()),
    remainingTotalValue: s.optional(s.string()),
    remainingUpfrontValue: s.optional(s.string()),
    _keysMap: {
      hourlyPrice: "HourlyPrice",
      remainingTotalValue: "RemainingTotalValue",
      remainingUpfrontValue: "RemainingUpfrontValue",
    },
  },
  { additionalProperties: s.json() },
);
