import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationFleetCancellationStateSchema,
  type CapacityReservationFleetCancellationState,
} from "./capacity-reservation-fleet-cancellation-state.js";
import {
  failedCapacityReservationFleetCancellationResultSchema,
  type FailedCapacityReservationFleetCancellationResult,
} from "./failed-capacity-reservation-fleet-cancellation-result.js";

export type CancelCapacityReservationFleetsResult = {
  /** Information about the Capacity Reservation Fleets that were successfully cancelled. */
  successfulFleetCancellations?: CapacityReservationFleetCancellationState[];
  /** Information about the Capacity Reservation Fleets that could not be cancelled. */
  failedFleetCancellations?: FailedCapacityReservationFleetCancellationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelCapacityReservationFleetsResultSchema: Schema<CancelCapacityReservationFleetsResult> =
  s.object<CancelCapacityReservationFleetsResult>(
    {
      successfulFleetCancellations: s.optional(
        s.array(s.lazy(() => capacityReservationFleetCancellationStateSchema)),
      ),
      failedFleetCancellations: s.optional(
        s.array(s.lazy(() => failedCapacityReservationFleetCancellationResultSchema)),
      ),
      _keysMap: {
        successfulFleetCancellations: "SuccessfulFleetCancellations",
        failedFleetCancellations: "FailedFleetCancellations",
      },
    },
    { additionalProperties: s.json() },
  );
