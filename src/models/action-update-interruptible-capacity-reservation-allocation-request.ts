import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  zeroSizePreferenceVariantLzfjirSchema,
  type ZeroSizePreferenceVariantLzfjir,
} from "./zero-size-preference-variant-lzfjir.js";

export type ActionUpdateInterruptibleCapacityReservationAllocationRequest = {
  /** @default "UpdateInterruptibleCapacityReservationAllocation" */
  action?: "UpdateInterruptibleCapacityReservationAllocation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ID of the source Capacity Reservation containing the interruptible allocation to modify.
   */
  capacityReservationId: string;
  /**
   * The new number of instances to allocate. Enter a higher number to add more capacity to share,
   * or a lower number to reclaim capacity to your source Capacity Reservation.
   */
  targetInstanceCount?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response.
   */
  dryRun?: boolean;
  /**
   * Specifies the updated behavior for the interruptible Capacity Reservation when you reduce its
   * allocation to zero instances. Specify retain to keep the interruptible Capacity Reservation
   * active at zero capacity so that you can allocate instances to it again later. Specify default
   * to cancel the interruptible Capacity Reservation and return the capacity to your source
   * Capacity Reservation.
   */
  zeroSizePreference?: ZeroSizePreferenceVariantLzfjir;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateInterruptibleCapacityReservationAllocationRequestSchema: Schema<ActionUpdateInterruptibleCapacityReservationAllocationRequest> =
  s.object<ActionUpdateInterruptibleCapacityReservationAllocationRequest>(
    {
      action: s.defaulted(
        s.literal("UpdateInterruptibleCapacityReservationAllocation"),
        "UpdateInterruptibleCapacityReservationAllocation",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationId: s.string(),
      targetInstanceCount: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      zeroSizePreference: s.optional(s.lazy(() => zeroSizePreferenceVariantLzfjirSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationId: "CapacityReservationId",
        targetInstanceCount: "TargetInstanceCount",
        dryRun: "DryRun",
        zeroSizePreference: "ZeroSizePreference",
      },
    },
    { additionalProperties: s.json() },
  );
