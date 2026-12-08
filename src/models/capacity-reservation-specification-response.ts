import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationPreferenceCapacityReservationSpecificationResponseSchema,
  type CapacityReservationPreferenceCapacityReservationSpecificationResponse,
} from "./capacity-reservation-preference-capacity-reservation-specification-response.js";
import {
  capacityReservationTargetResponseSchema,
  type CapacityReservationTargetResponse,
} from "./capacity-reservation-target-response.js";

export type CapacityReservationSpecificationResponse = {
  /**
   * Describes the instance's Capacity Reservation preferences. Possible preferences include: open -
   * The instance can run in any open Capacity Reservation that has matching attributes (instance
   * type, platform, Availability Zone). none - The instance avoids running in a Capacity
   * Reservation even if one is available. The instance runs in On-Demand capacity.
   */
  capacityReservationPreference?: CapacityReservationPreferenceCapacityReservationSpecificationResponse;
  capacityReservationTarget?: CapacityReservationTargetResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationSpecificationResponseSchema: Schema<CapacityReservationSpecificationResponse> =
  s.object<CapacityReservationSpecificationResponse>(
    {
      capacityReservationPreference: s.optional(
        s.lazy(() => capacityReservationPreferenceCapacityReservationSpecificationResponseSchema),
      ),
      capacityReservationTarget: s.optional(s.lazy(() => capacityReservationTargetResponseSchema)),
      _keysMap: {
        capacityReservationPreference: "CapacityReservationPreference",
        capacityReservationTarget: "CapacityReservationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
