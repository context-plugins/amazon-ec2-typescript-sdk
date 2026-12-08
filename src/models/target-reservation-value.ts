import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationValueSchema, type ReservationValue } from "./reservation-value.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";

export type TargetReservationValue = {
  reservationValue?: ReservationValue;
  targetConfiguration?: TargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetReservationValueSchema: Schema<TargetReservationValue> = s.object<TargetReservationValue>(
  {
    reservationValue: s.optional(s.lazy(() => reservationValueSchema)),
    targetConfiguration: s.optional(s.lazy(() => targetConfigurationSchema)),
    _keysMap: {
      reservationValue: "ReservationValue",
      targetConfiguration: "TargetConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
