import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy that determines how to allocate the target Spot Instance capacity across the Spot
 * Instance pools specified by the EC2 Fleet launch configuration. For more information, see
 * Allocation strategies for Spot Instances in the Amazon EC2 User Guide. price-capacity-optimized
 * (recommended) EC2 Fleet identifies the pools with the highest capacity availability for the
 * number of instances that are launching. This means that we will request Spot Instances from the
 * pools that we believe have the lowest chance of interruption in the near term. EC2 Fleet then
 * requests Spot Instances from the lowe
 */
export const AllocationStrategy = {
  LowestPrice: "lowest-price",
  Diversified: "diversified",
  CapacityOptimized: "capacity-optimized",
  CapacityOptimizedPrioritized: "capacity-optimized-prioritized",
  PriceCapacityOptimized: "price-capacity-optimized",
} as const;
export type AllocationStrategy = (typeof AllocationStrategy)[keyof typeof AllocationStrategy] | (string & {});

export const allocationStrategySchema: EnumSchema<AllocationStrategy> =
  s.enumOf<AllocationStrategy>(AllocationStrategy);
