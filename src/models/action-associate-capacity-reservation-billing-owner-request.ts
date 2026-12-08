import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateCapacityReservationBillingOwnerRequest = {
  /** @default "AssociateCapacityReservationBillingOwner" */
  action?: "AssociateCapacityReservationBillingOwner";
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
  /** The ID of the consumer account to which to assign billing. */
  unusedReservationBillingOwnerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateCapacityReservationBillingOwnerRequestSchema: Schema<ActionAssociateCapacityReservationBillingOwnerRequest> =
  s.object<ActionAssociateCapacityReservationBillingOwnerRequest>(
    {
      action: s.defaulted(
        s.literal("AssociateCapacityReservationBillingOwner"),
        "AssociateCapacityReservationBillingOwner",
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
