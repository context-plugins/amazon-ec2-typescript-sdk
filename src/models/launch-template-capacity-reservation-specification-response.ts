import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponseSchema,
  type CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse,
} from "./capacity-reservation-preference-launch-template-capacity-reservation-specification-response.js";
import {
  capacityReservationTargetResponseSchema,
  type CapacityReservationTargetResponse,
} from "./capacity-reservation-target-response.js";

export type LaunchTemplateCapacityReservationSpecificationResponse = {
  /**
   * Indicates the instance's Capacity Reservation preferences. Possible preferences include: open -
   * The instance can run in any open Capacity Reservation that has matching attributes (instance
   * type, platform, Availability Zone). none - The instance avoids running in a Capacity
   * Reservation even if one is available. The instance runs in On-Demand capacity.
   */
  capacityReservationPreference?: CapacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponse;
  capacityReservationTarget?: CapacityReservationTargetResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateCapacityReservationSpecificationResponseSchema: Schema<LaunchTemplateCapacityReservationSpecificationResponse> =
  s.object<LaunchTemplateCapacityReservationSpecificationResponse>(
    {
      capacityReservationPreference: s.optional(
        s.lazy(() =>
          capacityReservationPreferenceLaunchTemplateCapacityReservationSpecificationResponseSchema,
        ),
      ),
      capacityReservationTarget: s.optional(s.lazy(() => capacityReservationTargetResponseSchema)),
      _keysMap: {
        capacityReservationPreference: "CapacityReservationPreference",
        capacityReservationTarget: "CapacityReservationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
