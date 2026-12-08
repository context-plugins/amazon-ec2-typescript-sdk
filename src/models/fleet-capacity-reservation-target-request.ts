import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetCapacityReservationTargetRequest = {
  /** The IDs of the Capacity Reservations in which to launch the instances. */
  capacityReservationIds?: string[];
  /** The ARNs of the Capacity Reservation Resource Groups in which to launch the instances. */
  capacityReservationResourceGroupArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetCapacityReservationTargetRequestSchema: Schema<FleetCapacityReservationTargetRequest> =
  s.object<FleetCapacityReservationTargetRequest>(
    {
      capacityReservationIds: s.optional(s.array(s.string())),
      capacityReservationResourceGroupArns: s.optional(s.array(s.string())),
      _keysMap: {
        capacityReservationIds: "CapacityReservationIds",
        capacityReservationResourceGroupArns: "CapacityReservationResourceGroupArns",
      },
    },
    { additionalProperties: s.json() },
  );
