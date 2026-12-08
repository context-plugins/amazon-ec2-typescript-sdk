import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./capacity-reservation-preference-amazon-elastic-compute-cloud-launch-template-version-api.js";
import {
  capacityReservationTargetSchema,
  type CapacityReservationTarget,
} from "./capacity-reservation-target.js";

export type LaunchTemplateCapacityReservationSpecificationRequest = {
  /**
   * Indicates the instance's Capacity Reservation preferences. Possible preferences include:
   * capacity-reservations-only - The instance will only run in a Capacity Reservation or Capacity
   * Reservation group. If capacity isn't available, the instance will fail to launch. open - The
   * instance can run in any open Capacity Reservation that has matching attributes (instance type,
   * platform, Availability Zone, tenancy). none - The instance avoids running in a Capacity
   * Reservation even if one is available. The instance runs in On-Demand capacity.
   */
  capacityReservationPreference?: CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi;
  capacityReservationTarget?: CapacityReservationTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateCapacityReservationSpecificationRequestSchema: Schema<LaunchTemplateCapacityReservationSpecificationRequest> =
  s.object<LaunchTemplateCapacityReservationSpecificationRequest>(
    {
      capacityReservationPreference: s.optional(
        s.lazy(() => capacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      capacityReservationTarget: s.optional(s.lazy(() => capacityReservationTargetSchema)),
      _keysMap: {
        capacityReservationPreference: "CapacityReservationPreference",
        capacityReservationTarget: "CapacityReservationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
