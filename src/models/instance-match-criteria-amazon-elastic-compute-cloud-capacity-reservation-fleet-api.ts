import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of instance launches that the Capacity Reservation Fleet accepts. All Capacity
 * Reservations in the Fleet inherit this instance matching criteria. Currently, Capacity
 * Reservation Fleets support open instance matching criteria only. This means that instances that
 * have matching attributes (instance type, platform, and Availability Zone) run in the Capacity
 * Reservations automatically. Instances do not need to explicitly target a Capacity Reservation
 * Fleet to use its reserved capacity.
 */
export const InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi = {
  Open: "open",
} as const;
export type InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi =
  | (typeof InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi)[keyof typeof InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi]
  | (string & {});

export const instanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApiSchema: EnumSchema<InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi> =
  s.enumOf<InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi>(
    InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi,
  );
