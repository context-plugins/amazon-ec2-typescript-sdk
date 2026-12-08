import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of interruption applied to the interruptible reservation. */
export const InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult = {
  Adhoc: "adhoc",
} as const;
export type InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult =
  | (typeof InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult)[keyof typeof InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult]
  | (string & {});

export const interruptionTypeCreateInterruptibleCapacityReservationAllocationResultSchema: EnumSchema<InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult> =
  s.enumOf<InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult>(
    InterruptionTypeCreateInterruptibleCapacityReservationAllocationResult,
  );
