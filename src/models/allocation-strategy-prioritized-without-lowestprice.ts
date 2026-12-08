import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy that determines the order in which EC2 Fleet launches instances across the
 * reservation types that you specify. The only supported value is prioritized, which launches
 * instances in the priority order that you specify in your launch template overrides. If you don't
 * specify an allocation strategy, instances are launched in a random order.
 */
export const AllocationStrategyPrioritizedWithoutLowestprice = {
  Prioritized: "prioritized",
} as const;
export type AllocationStrategyPrioritizedWithoutLowestprice =
  | (typeof AllocationStrategyPrioritizedWithoutLowestprice)[keyof typeof AllocationStrategyPrioritizedWithoutLowestprice]
  | (string & {});

export const allocationStrategyPrioritizedWithoutLowestpriceSchema: EnumSchema<AllocationStrategyPrioritizedWithoutLowestprice> =
  s.enumOf<AllocationStrategyPrioritizedWithoutLowestprice>(AllocationStrategyPrioritizedWithoutLowestprice);
