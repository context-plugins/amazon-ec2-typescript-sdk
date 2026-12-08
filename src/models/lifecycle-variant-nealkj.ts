import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates if the instance that was launched is a Spot, On-Demand, Capacity Block for ML, or
 * interruptible Capacity Reservation instance.
 */
export const LifecycleVariantNealkj = {
  Spot: "spot",
  OnDemand: "on-demand",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
  CapacityBlock: "capacity-block",
} as const;
export type LifecycleVariantNealkj =
  | (typeof LifecycleVariantNealkj)[keyof typeof LifecycleVariantNealkj]
  | (string & {});

export const lifecycleVariantNealkjSchema: EnumSchema<LifecycleVariantNealkj> =
  s.enumOf<LifecycleVariantNealkj>(LifecycleVariantNealkj);
