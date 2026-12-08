import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationConfiguration = {
  /** The number of instances in the Capacity Reservation. */
  instanceCount?: number;
  /** The current state of the Capacity Reservation. */
  reservationState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationConfigurationSchema: Schema<CapacityReservationConfiguration> =
  s.object<CapacityReservationConfiguration>(
    {
      instanceCount: s.optional(s.int()),
      reservationState: s.optional(s.string()),
      _keysMap: {
        instanceCount: "InstanceCount",
        reservationState: "ReservationState",
      },
    },
    { additionalProperties: s.json() },
  );
