import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cancelCapacityReservationFleetErrorSchema,
  type CancelCapacityReservationFleetError,
} from "./cancel-capacity-reservation-fleet-error.js";

export type FailedCapacityReservationFleetCancellationResult = {
  /** The ID of the Capacity Reservation Fleet that could not be cancelled. */
  capacityReservationFleetId?: string;
  cancelCapacityReservationFleetError?: CancelCapacityReservationFleetError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedCapacityReservationFleetCancellationResultSchema: Schema<FailedCapacityReservationFleetCancellationResult> =
  s.object<FailedCapacityReservationFleetCancellationResult>(
    {
      capacityReservationFleetId: s.optional(s.string()),
      cancelCapacityReservationFleetError: s.optional(
        s.lazy(() => cancelCapacityReservationFleetErrorSchema),
      ),
      _keysMap: {
        capacityReservationFleetId: "CapacityReservationFleetId",
        cancelCapacityReservationFleetError: "CancelCapacityReservationFleetError",
      },
    },
    { additionalProperties: s.json() },
  );
