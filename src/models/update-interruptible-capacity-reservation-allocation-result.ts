import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interruptionTypeUpdateInterruptibleCapacityReservationAllocationResultSchema,
  type InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult,
} from "./interruption-type-update-interruptible-capacity-reservation-allocation-result.js";
import { statusPendingSchema, type StatusPending } from "./status-pending.js";

export type UpdateInterruptibleCapacityReservationAllocationResult = {
  /** The ID of the interruptible Capacity Reservation that was modified. */
  interruptibleCapacityReservationId?: string;
  /**
   * The ID of the source Capacity Reservation to which capacity was reclaimed or from which
   * capacity was allocated.
   */
  sourceCapacityReservationId?: string;
  /** The current number of instances allocated to the interruptible reservation. */
  instanceCount?: number;
  /** The requested number of instances for the interruptible Capacity Reservation. */
  targetInstanceCount?: number;
  /** The current status of the allocation (updating during reclamation, active when complete). */
  status?: StatusPending;
  /** The interruption type for the interruptible reservation. */
  interruptionType?: InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInterruptibleCapacityReservationAllocationResultSchema: Schema<UpdateInterruptibleCapacityReservationAllocationResult> =
  s.object<UpdateInterruptibleCapacityReservationAllocationResult>(
    {
      interruptibleCapacityReservationId: s.optional(s.string()),
      sourceCapacityReservationId: s.optional(s.string()),
      instanceCount: s.optional(s.int()),
      targetInstanceCount: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusPendingSchema)),
      interruptionType: s.optional(
        s.lazy(() => interruptionTypeUpdateInterruptibleCapacityReservationAllocationResultSchema),
      ),
      _keysMap: {
        interruptibleCapacityReservationId: "InterruptibleCapacityReservationId",
        sourceCapacityReservationId: "SourceCapacityReservationId",
        instanceCount: "InstanceCount",
        targetInstanceCount: "TargetInstanceCount",
        status: "Status",
        interruptionType: "InterruptionType",
      },
    },
    { additionalProperties: s.json() },
  );
