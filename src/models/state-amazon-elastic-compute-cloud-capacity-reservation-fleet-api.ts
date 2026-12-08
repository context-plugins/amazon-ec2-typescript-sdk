import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the Capacity Reservation Fleet. Possible states include: submitted - The Capacity
 * Reservation Fleet request has been submitted and Amazon Elastic Compute Cloud is preparing to
 * create the Capacity Reservations. modifying - The Capacity Reservation Fleet is being modified.
 * The Fleet remains in this state until the modification is complete. active - The Capacity
 * Reservation Fleet has fulfilled its total target capacity and it is attempting to maintain this
 * capacity. The Fleet remains in this state until it is modified or deleted. partially_fulfilled -
 * The Capacity Reservation Fleet h
 */
export const StateAmazonElasticComputeCloudCapacityReservationFleetApi = {
  Submitted: "submitted",
  Modifying: "modifying",
  Active: "active",
  PartiallyFulfilled: "partially_fulfilled",
  Expiring: "expiring",
  Expired: "expired",
  Cancelling: "cancelling",
  Cancelled: "cancelled",
  Failed: "failed",
} as const;
export type StateAmazonElasticComputeCloudCapacityReservationFleetApi =
  | (typeof StateAmazonElasticComputeCloudCapacityReservationFleetApi)[keyof typeof StateAmazonElasticComputeCloudCapacityReservationFleetApi]
  | (string & {});

export const stateAmazonElasticComputeCloudCapacityReservationFleetApiSchema: EnumSchema<StateAmazonElasticComputeCloudCapacityReservationFleetApi> =
  s.enumOf<StateAmazonElasticComputeCloudCapacityReservationFleetApi>(
    StateAmazonElasticComputeCloudCapacityReservationFleetApi,
  );
