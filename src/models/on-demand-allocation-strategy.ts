import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The order of the launch template overrides to use in fulfilling On-Demand capacity. If you
 * specify lowestPrice, Spot Fleet uses price to determine the order, launching the lowest price
 * first. If you specify prioritized, Spot Fleet uses the priority that you assign to each Spot
 * Fleet launch template override, launching the highest priority first. If you do not specify a
 * value, Spot Fleet defaults to lowestPrice.
 */
export const OnDemandAllocationStrategy = {
  LowestPrice: "lowestPrice",
  Prioritized: "prioritized",
} as const;
export type OnDemandAllocationStrategy =
  | (typeof OnDemandAllocationStrategy)[keyof typeof OnDemandAllocationStrategy]
  | (string & {});

export const onDemandAllocationStrategySchema: EnumSchema<OnDemandAllocationStrategy> =
  s.enumOf<OnDemandAllocationStrategy>(OnDemandAllocationStrategy);
