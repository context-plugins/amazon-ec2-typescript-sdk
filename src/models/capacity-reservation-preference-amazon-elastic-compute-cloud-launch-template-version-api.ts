import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the instance's Capacity Reservation preferences. Possible preferences include:
 * capacity-reservations-only - The instance will only run in a Capacity Reservation or Capacity
 * Reservation group. If capacity isn't available, the instance will fail to launch. open - The
 * instance can run in any open Capacity Reservation that has matching attributes (instance type,
 * platform, Availability Zone, tenancy). none - The instance avoids running in a Capacity
 * Reservation even if one is available. The instance runs in On-Demand capacity.
 */
export const CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  CapacityReservationsOnly: "capacity-reservations-only",
  Open: "open",
  None: "none",
} as const;
export type CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const capacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    CapacityReservationPreferenceAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
