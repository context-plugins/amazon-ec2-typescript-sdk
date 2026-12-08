import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelCapacityReservationFleetsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the Capacity Reservation Fleets to cancel. */
  capacityReservationFleetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelCapacityReservationFleetsRequestSchema: Schema<CancelCapacityReservationFleetsRequest> =
  s.object<CancelCapacityReservationFleetsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      capacityReservationFleetIds: s.array(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        capacityReservationFleetIds: "CapacityReservationFleetIds",
      },
    },
    { additionalProperties: s.json() },
  );
