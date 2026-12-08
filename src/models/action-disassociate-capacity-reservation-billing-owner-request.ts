import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateCapacityReservationBillingOwnerRequest = {
  /** @default "DisassociateCapacityReservationBillingOwner" */
  action?: "DisassociateCapacityReservationBillingOwner";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDisassociateCapacityReservationBillingOwnerRequestSchema: Schema<ActionDisassociateCapacityReservationBillingOwnerRequest> =
  s.object<ActionDisassociateCapacityReservationBillingOwnerRequest>(
    {
      action: s.defaulted(
        s.literal("DisassociateCapacityReservationBillingOwner"),
        "DisassociateCapacityReservationBillingOwner",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      capacityReservationId: s.string(),
      unusedReservationBillingOwnerId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        capacityReservationId: "CapacityReservationId",
        unusedReservationBillingOwnerId: "UnusedReservationBillingOwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
