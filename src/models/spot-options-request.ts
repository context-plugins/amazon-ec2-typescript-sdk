import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allocationStrategySchema, type AllocationStrategy } from "./allocation-strategy.js";
import {
  fleetSpotMaintenanceStrategiesRequestSchema,
  type FleetSpotMaintenanceStrategiesRequest,
} from "./fleet-spot-maintenance-strategies-request.js";
import {
  instanceInterruptionBehaviorSchema,
  type InstanceInterruptionBehavior,
} from "./instance-interruption-behavior.js";

export type SpotOptionsRequest = {
  /**
   * The strategy that determines how to allocate the target Spot Instance capacity across the Spot
   * Instance pools specified by the EC2 Fleet launch configuration. For more information, see
   * Allocation strategies for Spot Instances in the Amazon EC2 User Guide. price-capacity-optimized
   * (recommended) EC2 Fleet identifies the pools with the highest capacity availability for the
   * number of instances that are launching. This means that we will request Spot Instances from the
   * pools that we believe have the lowest chance of interruption in the near term. EC2 Fleet then
   * requests Spot Instances from the lowe
   */
  allocationStrategy?: AllocationStrategy;
  maintenanceStrategies?: FleetSpotMaintenanceStrategiesRequest;
  /** The behavior when a Spot Instance is interrupted. Default: terminate */
  instanceInterruptionBehavior?: InstanceInterruptionBehavior;
  /**
   * The number of Spot pools across which to allocate your target Spot capacity. Supported only
   * when Spot AllocationStrategy is set to lowest-price. EC2 Fleet selects the cheapest Spot pools
   * and evenly allocates your target Spot capacity across the number of Spot pools that you
   * specify. Note that EC2 Fleet attempts to draw Spot Instances from the number of pools that you
   * specify on a best effort basis. If a pool runs out of Spot capacity before fulfilling your
   * target capacity, EC2 Fleet will continue to fulfill your request by drawing from the next
   * cheapest pool. To ensure that your target capacit
   */
  instancePoolsToUseCount?: number;
  /**
   * Indicates that the fleet uses a single instance type to launch all Spot Instances in the fleet.
   * Supported only for fleets of type instant.
   */
  singleInstanceType?: boolean;
  /**
   * Indicates that the fleet launches all Spot Instances into a single Availability Zone. Supported
   * only for fleets of type instant.
   */
  singleAvailabilityZone?: boolean;
  /**
   * The minimum target capacity for Spot Instances in the fleet. If this minimum capacity isn't
   * reached, no instances are launched. Constraints: Maximum value of 1000. Supported only for
   * fleets of type instant. At least one of the following must be specified: SingleAvailabilityZone
   * | SingleInstanceType
   */
  minTargetCapacity?: number;
  /**
   * The maximum amount per hour for Spot Instances that you're willing to pay. We do not recommend
   * using this parameter because it can lead to increased interruptions. If you do not specify this
   * parameter, you will pay the current Spot price. If you specify a maximum price, your Spot
   * Instances will be interrupted more frequently than if you do not specify this parameter. If
   * your fleet includes T instances that are configured as unlimited, and if their average CPU
   * usage exceeds the baseline utilization, you will incur a charge for surplus credits. The
   * MaxTotalPrice does not account for surplus cred
   */
  maxTotalPrice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotOptionsRequestSchema: Schema<SpotOptionsRequest> = s.object<SpotOptionsRequest>(
  {
    allocationStrategy: s.optional(s.lazy(() => allocationStrategySchema)),
    maintenanceStrategies: s.optional(s.lazy(() => fleetSpotMaintenanceStrategiesRequestSchema)),
    instanceInterruptionBehavior: s.optional(s.lazy(() => instanceInterruptionBehaviorSchema)),
    instancePoolsToUseCount: s.optional(s.int()),
    singleInstanceType: s.optional(s.boolean()),
    singleAvailabilityZone: s.optional(s.boolean()),
    minTargetCapacity: s.optional(s.int()),
    maxTotalPrice: s.optional(s.string()),
    _keysMap: {
      allocationStrategy: "AllocationStrategy",
      maintenanceStrategies: "MaintenanceStrategies",
      instanceInterruptionBehavior: "InstanceInterruptionBehavior",
      instancePoolsToUseCount: "InstancePoolsToUseCount",
      singleInstanceType: "SingleInstanceType",
      singleAvailabilityZone: "SingleAvailabilityZone",
      minTargetCapacity: "MinTargetCapacity",
      maxTotalPrice: "MaxTotalPrice",
    },
  },
  { additionalProperties: s.json() },
);
