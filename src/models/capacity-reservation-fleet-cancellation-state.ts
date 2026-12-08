import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentFleetStateSchema, type CurrentFleetState } from "./current-fleet-state.js";
import { previousFleetStateSchema, type PreviousFleetState } from "./previous-fleet-state.js";

export type CapacityReservationFleetCancellationState = {
  /** The current state of the Capacity Reservation Fleet. */
  currentFleetState?: CurrentFleetState;
  /** The previous state of the Capacity Reservation Fleet. */
  previousFleetState?: PreviousFleetState;
  /** The ID of the Capacity Reservation Fleet that was successfully cancelled. */
  capacityReservationFleetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationFleetCancellationStateSchema: Schema<CapacityReservationFleetCancellationState> =
  s.object<CapacityReservationFleetCancellationState>(
    {
      currentFleetState: s.optional(s.lazy(() => currentFleetStateSchema)),
      previousFleetState: s.optional(s.lazy(() => previousFleetStateSchema)),
      capacityReservationFleetId: s.optional(s.string()),
      _keysMap: {
        currentFleetState: "CurrentFleetState",
        previousFleetState: "PreviousFleetState",
        capacityReservationFleetId: "CapacityReservationFleetId",
      },
    },
    { additionalProperties: s.json() },
  );
