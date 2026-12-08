import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the instance's Capacity Reservation preferences. Possible preferences include:
 * capacity-reservations-only - The instance will only run in a Capacity Reservation or Capacity
 * Reservation group. If capacity isn't available, the instance will fail to launch. open - The
 * instance can run in any open Capacity Reservation that has matching attributes (instance type,
 * platform, Availability Zone, and tenancy). If capacity isn't available, the instance runs as an
 * On-Demand Instance. none - The instance doesn't run in a Capacity Reservation even if one is
 * available. The instance runs as an On-De
 */
export const CapacityReservationPreference = {
  CapacityReservationsOnly: "capacity-reservations-only",
  Open: "open",
  None: "none",
} as const;
export type CapacityReservationPreference =
  | (typeof CapacityReservationPreference)[keyof typeof CapacityReservationPreference]
  | (string & {});

export const capacityReservationPreferenceSchema: EnumSchema<CapacityReservationPreference> =
  s.enumOf<CapacityReservationPreference>(CapacityReservationPreference);
