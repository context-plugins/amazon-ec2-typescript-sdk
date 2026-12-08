import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy that determines the order of the launch template overrides to use in fulfilling
 * On-Demand capacity. lowest-price - EC2 Fleet uses price to determine the order, launching the
 * lowest price first. prioritized - EC2 Fleet uses the priority that you assigned to each launch
 * template override, launching the highest priority first. Default: lowest-price
 */
export const AllocationStrategyPrioritized = {
  LowestPrice: "lowest-price",
  Prioritized: "prioritized",
} as const;
export type AllocationStrategyPrioritized =
  | (typeof AllocationStrategyPrioritized)[keyof typeof AllocationStrategyPrioritized]
  | (string & {});

export const allocationStrategyPrioritizedSchema: EnumSchema<AllocationStrategyPrioritized> =
  s.enumOf<AllocationStrategyPrioritized>(AllocationStrategyPrioritized);
