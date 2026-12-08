import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityReservationSchema, type CapacityReservation } from "./capacity-reservation.js";

export type CreateCapacityReservationResult = {
  capacityReservation?: CapacityReservation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityReservationResultSchema: Schema<CreateCapacityReservationResult> =
  s.object<CreateCapacityReservationResult>(
    {
      capacityReservation: s.optional(s.lazy(() => capacityReservationSchema)),
      _keysMap: {
        capacityReservation: "CapacityReservation",
      },
    },
    { additionalProperties: s.json() },
  );
