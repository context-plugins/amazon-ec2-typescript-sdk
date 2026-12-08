import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interruptionTypeCreateInterruptibleCapacityReservationAllocationResultSchema,
  type InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult,
} from "./interruption-type-create-interruptible-capacity-reservation-allocation-result.js";
import {
  statusCreateInterruptibleCapacityReservationAllocationResultSchema,
  type StatusCreateInterruptibleCapacityReservationAllocationResult,
} from "./status-create-interruptible-capacity-reservation-allocation-result.js";

export type CreateInterruptibleCapacityReservationAllocationResult = {
  /**
   * The ID of the source Capacity Reservation from which the interruptible Capacity Reservation was
   * created.
   */
  sourceCapacityReservationId?: string;
  /** The number of instances allocated to the interruptible reservation. */
  targetInstanceCount?: number;
  /** The current status of the allocation request (creating, active, updating). */
  status?: StatusCreateInterruptibleCapacityReservationAllocationResult;
  /** The type of interruption applied to the interruptible reservation. */
  interruptionType?: InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInterruptibleCapacityReservationAllocationResultSchema: Schema<CreateInterruptibleCapacityReservationAllocationResult> =
  s.object<CreateInterruptibleCapacityReservationAllocationResult>(
    {
      sourceCapacityReservationId: s.optional(s.string()),
      targetInstanceCount: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusCreateInterruptibleCapacityReservationAllocationResultSchema)),
      interruptionType: s.optional(
        s.lazy(() => interruptionTypeCreateInterruptibleCapacityReservationAllocationResultSchema),
      ),
      _keysMap: {
        sourceCapacityReservationId: "SourceCapacityReservationId",
        targetInstanceCount: "TargetInstanceCount",
        status: "Status",
        interruptionType: "InterruptionType",
      },
    },
    { additionalProperties: s.json() },
  );
