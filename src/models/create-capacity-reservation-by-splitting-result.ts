import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityReservationSchema, type CapacityReservation } from "./capacity-reservation.js";

export type CreateCapacityReservationBySplittingResult = {
  sourceCapacityReservation?: CapacityReservation;
  destinationCapacityReservation?: CapacityReservation;
  /**
   * The number of instances in the new Capacity Reservation. The number of instances in the source
   * Capacity Reservation was reduced by this amount.
   */
  instanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityReservationBySplittingResultSchema: Schema<CreateCapacityReservationBySplittingResult> =
  s.object<CreateCapacityReservationBySplittingResult>(
    {
      sourceCapacityReservation: s.optional(s.lazy(() => capacityReservationSchema)),
      destinationCapacityReservation: s.optional(s.lazy(() => capacityReservationSchema)),
      instanceCount: s.optional(s.int()),
      _keysMap: {
        sourceCapacityReservation: "SourceCapacityReservation",
        destinationCapacityReservation: "DestinationCapacityReservation",
        instanceCount: "InstanceCount",
      },
    },
    { additionalProperties: s.json() },
  );
