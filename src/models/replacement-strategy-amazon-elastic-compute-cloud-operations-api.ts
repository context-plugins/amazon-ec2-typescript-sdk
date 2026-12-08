import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The replacement strategy to use. Only available for fleets of type maintain. launch - Spot Fleet
 * launches a new replacement Spot Instance when a rebalance notification is emitted for an existing
 * Spot Instance in the fleet. Spot Fleet does not terminate the instances that receive a rebalance
 * notification. You can terminate the old instances, or you can leave them running. You are charged
 * for all instances while they are running. launch-before-terminate - Spot Fleet launches a new
 * replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance
 * in the fleet, and t
 */
export const ReplacementStrategyAmazonElasticComputeCloudOperationsApi = {
  Launch: "launch",
  LaunchBeforeTerminate: "launch-before-terminate",
} as const;
export type ReplacementStrategyAmazonElasticComputeCloudOperationsApi =
  | (typeof ReplacementStrategyAmazonElasticComputeCloudOperationsApi)[keyof typeof ReplacementStrategyAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const replacementStrategyAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ReplacementStrategyAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ReplacementStrategyAmazonElasticComputeCloudOperationsApi>(
    ReplacementStrategyAmazonElasticComputeCloudOperationsApi,
  );
