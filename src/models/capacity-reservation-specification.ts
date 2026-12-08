import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationPreferenceSchema,
  type CapacityReservationPreference,
} from "./capacity-reservation-preference.js";
import {
  capacityReservationTargetSchema,
  type CapacityReservationTarget,
} from "./capacity-reservation-target.js";

export type CapacityReservationSpecification = {
  /**
   * Indicates the instance's Capacity Reservation preferences. Possible preferences include:
   * capacity-reservations-only - The instance will only run in a Capacity Reservation or Capacity
   * Reservation group. If capacity isn't available, the instance will fail to launch. open - The
   * instance can run in any open Capacity Reservation that has matching attributes (instance type,
   * platform, Availability Zone, and tenancy). If capacity isn't available, the instance runs as an
   * On-Demand Instance. none - The instance doesn't run in a Capacity Reservation even if one is
   * available. The instance runs as an On-De
   */
  capacityReservationPreference?: CapacityReservationPreference;
  capacityReservationTarget?: CapacityReservationTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationSpecificationSchema: Schema<CapacityReservationSpecification> =
  s.object<CapacityReservationSpecification>(
    {
      capacityReservationPreference: s.optional(s.lazy(() => capacityReservationPreferenceSchema)),
      capacityReservationTarget: s.optional(s.lazy(() => capacityReservationTargetSchema)),
      _keysMap: {
        capacityReservationPreference: "CapacityReservationPreference",
        capacityReservationTarget: "CapacityReservationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
