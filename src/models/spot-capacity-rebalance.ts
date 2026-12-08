import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replacementStrategyAmazonElasticComputeCloudOperationsApiSchema,
  type ReplacementStrategyAmazonElasticComputeCloudOperationsApi,
} from "./replacement-strategy-amazon-elastic-compute-cloud-operations-api.js";

export type SpotCapacityRebalance = {
  /**
   * The replacement strategy to use. Only available for fleets of type maintain. launch - Spot
   * Fleet launches a new replacement Spot Instance when a rebalance notification is emitted for an
   * existing Spot Instance in the fleet. Spot Fleet does not terminate the instances that receive a
   * rebalance notification. You can terminate the old instances, or you can leave them running. You
   * are charged for all instances while they are running. launch-before-terminate - Spot Fleet
   * launches a new replacement Spot Instance when a rebalance notification is emitted for an
   * existing Spot Instance in the fleet, and t
   */
  replacementStrategy?: ReplacementStrategyAmazonElasticComputeCloudOperationsApi;
  /**
   * The amount of time (in seconds) that Amazon EC2 waits before terminating the old Spot Instance
   * after launching a new replacement Spot Instance. Required when ReplacementStrategy is set to
   * launch-before-terminate. Not valid when ReplacementStrategy is set to launch. Valid values:
   * Minimum value of 120 seconds. Maximum value of 7200 seconds.
   */
  terminationDelay?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotCapacityRebalanceSchema: Schema<SpotCapacityRebalance> = s.object<SpotCapacityRebalance>(
  {
    replacementStrategy: s.optional(
      s.lazy(() => replacementStrategyAmazonElasticComputeCloudOperationsApiSchema),
    ),
    terminationDelay: s.optional(s.int()),
    _keysMap: {
      replacementStrategy: "ReplacementStrategy",
      terminationDelay: "TerminationDelay",
    },
  },
  { additionalProperties: s.json() },
);
