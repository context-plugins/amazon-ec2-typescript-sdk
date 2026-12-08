import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The replacement strategy to use. Only available for fleets of type maintain. launch - EC2 Fleet
 * launches a new replacement Spot Instance when a rebalance notification is emitted for an existing
 * Spot Instance in the fleet. EC2 Fleet does not terminate the instances that receive a rebalance
 * notification. You can terminate the old instances, or you can leave them running. You are charged
 * for all instances while they are running. launch-before-terminate - EC2 Fleet launches a new
 * replacement Spot Instance when a rebalance notification is emitted for an existing Spot Instance
 * in the fleet, and then
 */
export const ReplacementStrategyFleetSpotCapacityRebalance = {
  Launch: "launch",
  LaunchBeforeTerminate: "launch-before-terminate",
} as const;
export type ReplacementStrategyFleetSpotCapacityRebalance =
  | (typeof ReplacementStrategyFleetSpotCapacityRebalance)[keyof typeof ReplacementStrategyFleetSpotCapacityRebalance]
  | (string & {});

export const replacementStrategyFleetSpotCapacityRebalanceSchema: EnumSchema<ReplacementStrategyFleetSpotCapacityRebalance> =
  s.enumOf<ReplacementStrategyFleetSpotCapacityRebalance>(ReplacementStrategyFleetSpotCapacityRebalance);
