import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The interruption type for the interruptible reservation. */
export const InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult = {
  Adhoc: "adhoc",
} as const;
export type InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult =
  | (typeof InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult)[keyof typeof InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult]
  | (string & {});

export const interruptionTypeUpdateInterruptibleCapacityReservationAllocationResultSchema: EnumSchema<InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult> =
  s.enumOf<InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult>(
    InterruptionTypeUpdateInterruptibleCapacityReservationAllocationResult,
  );
