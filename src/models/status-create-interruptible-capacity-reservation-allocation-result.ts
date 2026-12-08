import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the allocation request (creating, active, updating). */
export const StatusCreateInterruptibleCapacityReservationAllocationResult = {
  Pending: "pending",
  Active: "active",
  Updating: "updating",
  Canceling: "canceling",
  Canceled: "canceled",
  Failed: "failed",
} as const;
export type StatusCreateInterruptibleCapacityReservationAllocationResult =
  | (typeof StatusCreateInterruptibleCapacityReservationAllocationResult)[keyof typeof StatusCreateInterruptibleCapacityReservationAllocationResult]
  | (string & {});

export const statusCreateInterruptibleCapacityReservationAllocationResultSchema: EnumSchema<StatusCreateInterruptibleCapacityReservationAllocationResult> =
  s.enumOf<StatusCreateInterruptibleCapacityReservationAllocationResult>(
    StatusCreateInterruptibleCapacityReservationAllocationResult,
  );
