import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationValueSchema, type ReservationValue } from "./reservation-value.js";

export type ReservedInstanceReservationValue = {
  reservationValue?: ReservationValue;
  /** The ID of the Convertible Reserved Instance that you are exchanging. */
  reservedInstanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstanceReservationValueSchema: Schema<ReservedInstanceReservationValue> =
  s.object<ReservedInstanceReservationValue>(
    {
      reservationValue: s.optional(s.lazy(() => reservationValueSchema)),
      reservedInstanceId: s.optional(s.string()),
      _keysMap: {
        reservationValue: "ReservationValue",
        reservedInstanceId: "ReservedInstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
