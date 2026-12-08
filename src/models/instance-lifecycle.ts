import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether this is a Spot Instance or a Scheduled Instance. */
export const InstanceLifecycle = {
  Spot: "spot",
  Scheduled: "scheduled",
  CapacityBlock: "capacity-block",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
} as const;
export type InstanceLifecycle = (typeof InstanceLifecycle)[keyof typeof InstanceLifecycle] | (string & {});

export const instanceLifecycleSchema: EnumSchema<InstanceLifecycle> =
  s.enumOf<InstanceLifecycle>(InstanceLifecycle);
