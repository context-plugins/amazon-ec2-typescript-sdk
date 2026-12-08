import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationStatus = {
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  /** The combined amount of Available and Unavailable capacity in the Capacity Reservation. */
  totalCapacity?: number;
  /**
   * The remaining capacity. Indicates the amount of resources that can be launched into the
   * Capacity Reservation.
   */
  totalAvailableCapacity?: number;
  /**
   * The used capacity. Indicates that the capacity is in use by resources that are running in the
   * Capacity Reservation.
   */
  totalUnavailableCapacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationStatusSchema: Schema<CapacityReservationStatus> =
  s.object<CapacityReservationStatus>(
    {
      capacityReservationId: s.optional(s.string()),
      totalCapacity: s.optional(s.int()),
      totalAvailableCapacity: s.optional(s.int()),
      totalUnavailableCapacity: s.optional(s.int()),
      _keysMap: {
        capacityReservationId: "CapacityReservationId",
        totalCapacity: "TotalCapacity",
        totalAvailableCapacity: "TotalAvailableCapacity",
        totalUnavailableCapacity: "TotalUnavailableCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
