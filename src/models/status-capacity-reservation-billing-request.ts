import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the request. For more information, see View billing assignment requests for a
 * shared Amazon EC2 Capacity Reservation.
 */
export const StatusCapacityReservationBillingRequest = {
  Pending: "pending",
  Accepted: "accepted",
  Rejected: "rejected",
  Cancelled: "cancelled",
  Revoked: "revoked",
  Expired: "expired",
} as const;
export type StatusCapacityReservationBillingRequest =
  | (typeof StatusCapacityReservationBillingRequest)[keyof typeof StatusCapacityReservationBillingRequest]
  | (string & {});

export const statusCapacityReservationBillingRequestSchema: EnumSchema<StatusCapacityReservationBillingRequest> =
  s.enumOf<StatusCapacityReservationBillingRequest>(StatusCapacityReservationBillingRequest);
