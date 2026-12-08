import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectCapacityReservationBillingOwnershipRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the Capacity Reservation for which to reject the request. */
  capacityReservationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectCapacityReservationBillingOwnershipRequestSchema: Schema<RejectCapacityReservationBillingOwnershipRequest> =
  s.object<RejectCapacityReservationBillingOwnershipRequest>(
    {
      dryRun: s.optional(s.boolean()),
      capacityReservationId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        capacityReservationId: "CapacityReservationId",
      },
    },
    { additionalProperties: s.json() },
  );
