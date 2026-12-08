import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy that determines how to allocate the target Spot Instance capacity across the Spot
 * Instance pools specified by the Spot Fleet launch configuration. For more information, see
 * Allocation strategies for Spot Instances in the Amazon EC2 User Guide. priceCapacityOptimized
 * (recommended) Spot Fleet identifies the pools with the highest capacity availability for the
 * number of instances that are launching. This means that we will request Spot Instances from the
 * pools that we believe have the lowest chance of interruption in the near term. Spot Fleet then
 * requests Spot Instances from the low
 */
export const AllocationStrategyAmazonElasticComputeCloudOperationsApi = {
  LowestPrice: "lowestPrice",
  Diversified: "diversified",
  CapacityOptimized: "capacityOptimized",
  CapacityOptimizedPrioritized: "capacityOptimizedPrioritized",
  PriceCapacityOptimized: "priceCapacityOptimized",
} as const;
export type AllocationStrategyAmazonElasticComputeCloudOperationsApi =
  | (typeof AllocationStrategyAmazonElasticComputeCloudOperationsApi)[keyof typeof AllocationStrategyAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const allocationStrategyAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<AllocationStrategyAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<AllocationStrategyAmazonElasticComputeCloudOperationsApi>(
    AllocationStrategyAmazonElasticComputeCloudOperationsApi,
  );
