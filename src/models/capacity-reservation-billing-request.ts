import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityReservationInfoSchema, type CapacityReservationInfo } from "./capacity-reservation-info.js";
import {
  statusCapacityReservationBillingRequestSchema,
  type StatusCapacityReservationBillingRequest,
} from "./status-capacity-reservation-billing-request.js";

export type CapacityReservationBillingRequest = {
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  /** The ID of the Amazon Web Services account that initiated the request. */
  requestedBy?: string;
  /** The ID of the Amazon Web Services account to which the request was sent. */
  unusedReservationBillingOwnerId?: string;
  /** The date and time, in UTC time format, at which the request was initiated. */
  lastUpdateTime?: Date;
  /**
   * The status of the request. For more information, see View billing assignment requests for a
   * shared Amazon EC2 Capacity Reservation.
   */
  status?: StatusCapacityReservationBillingRequest;
  /** Information about the status. */
  statusMessage?: string;
  capacityReservationInfo?: CapacityReservationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationBillingRequestSchema: Schema<CapacityReservationBillingRequest> =
  s.object<CapacityReservationBillingRequest>(
    {
      capacityReservationId: s.optional(s.string()),
      requestedBy: s.optional(s.string()),
      unusedReservationBillingOwnerId: s.optional(s.string()),
      lastUpdateTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusCapacityReservationBillingRequestSchema)),
      statusMessage: s.optional(s.string()),
      capacityReservationInfo: s.optional(s.lazy(() => capacityReservationInfoSchema)),
      _keysMap: {
        capacityReservationId: "CapacityReservationId",
        requestedBy: "RequestedBy",
        unusedReservationBillingOwnerId: "UnusedReservationBillingOwnerId",
        lastUpdateTime: "LastUpdateTime",
        status: "Status",
        statusMessage: "StatusMessage",
        capacityReservationInfo: "CapacityReservationInfo",
      },
    },
    { additionalProperties: s.json() },
  );
