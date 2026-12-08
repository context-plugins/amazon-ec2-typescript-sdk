import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the instance's Capacity Reservation preferences. Possible preferences include: open -
 * The instance can run in any open Capacity Reservation that has matching attributes (instance
 * type, platform, Availability Zone). none - The instance avoids running in a Capacity Reservation
 * even if one is available. The instance runs in On-Demand capacity.
 */
export const CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse = {
  CapacityReservationsOnly: "capacity-reservations-only",
  Open: "open",
  None: "none",
} as const;
export type CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse =
  | (typeof CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse)[keyof typeof CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse]
  | (string & {});

export const capacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponseSchema: EnumSchema<CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse> =
  s.enumOf<CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse>(
    CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse,
  );
