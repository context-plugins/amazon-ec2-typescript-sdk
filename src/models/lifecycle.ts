import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates if the instance that could not be launched was a Spot, On-Demand, Capacity Block for
 * ML, or interruptible Capacity Reservation instance. If you are using ReservedCapacityOptions with
 * on-demand-capacity-reservation in the ReservationTypes list, the value can also be
 * on-demand-capacity-reservation.
 */
export const Lifecycle = {
  Spot: "spot",
  OnDemand: "on-demand",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
  CapacityBlock: "capacity-block",
} as const;
export type Lifecycle = (typeof Lifecycle)[keyof typeof Lifecycle] | (string & {});

export const lifecycleSchema: EnumSchema<Lifecycle> = s.enumOf<Lifecycle>(Lifecycle);
