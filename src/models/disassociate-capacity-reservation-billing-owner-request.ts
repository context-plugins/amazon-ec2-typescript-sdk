import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateCapacityReservationBillingOwnerRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the Capacity Reservation. */
  capacityReservationId: string;
  /** The ID of the consumer account to which the request was sent. */
  unusedReservationBillingOwnerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateCapacityReservationBillingOwnerRequestSchema: Schema<DisassociateCapacityReservationBillingOwnerRequest> =
  s.object<DisassociateCapacityReservationBillingOwnerRequest>(
    {
      dryRun: s.optional(s.boolean()),
      capacityReservationId: s.string(),
      unusedReservationBillingOwnerId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        capacityReservationId: "CapacityReservationId",
        unusedReservationBillingOwnerId: "UnusedReservationBillingOwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
