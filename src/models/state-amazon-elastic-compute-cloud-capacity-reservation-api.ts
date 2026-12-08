import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the Capacity Reservation. A Capacity Reservation can be in one of the
 * following states: active - The capacity is available for use. expired - The Capacity Reservation
 * expired automatically at the date and time specified in your reservation request. The reserved
 * capacity is no longer available for your use. cancelled - The Capacity Reservation was canceled.
 * The reserved capacity is no longer available for your use. pending - The Capacity Reservation
 * request was successful but the capacity provisioning is still pending. failed - The Capacity
 * Reservation request has failed. A
 */
export const StateAmazonElasticComputeCloudCapacityReservationApi = {
  Active: "active",
  Expired: "expired",
  Cancelled: "cancelled",
  Pending: "pending",
  Failed: "failed",
  Scheduled: "scheduled",
  PaymentPending: "payment-pending",
  PaymentFailed: "payment-failed",
  Assessing: "assessing",
  Delayed: "delayed",
  Unsupported: "unsupported",
  Cancelling: "cancelling",
  Unavailable: "unavailable",
} as const;
export type StateAmazonElasticComputeCloudCapacityReservationApi =
  | (typeof StateAmazonElasticComputeCloudCapacityReservationApi)[keyof typeof StateAmazonElasticComputeCloudCapacityReservationApi]
  | (string & {});

export const stateAmazonElasticComputeCloudCapacityReservationApiSchema: EnumSchema<StateAmazonElasticComputeCloudCapacityReservationApi> =
  s.enumOf<StateAmazonElasticComputeCloudCapacityReservationApi>(
    StateAmazonElasticComputeCloudCapacityReservationApi,
  );
