import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategyPrioritizedSchema,
  type AllocationStrategyPrioritized,
} from "./allocation-strategy-prioritized.js";
import {
  capacityReservationOptionsRequestSchema,
  type CapacityReservationOptionsRequest,
} from "./capacity-reservation-options-request.js";

export type OnDemandOptionsRequest = {
  /**
   * The strategy that determines the order of the launch template overrides to use in fulfilling
   * On-Demand capacity. lowest-price - EC2 Fleet uses price to determine the order, launching the
   * lowest price first. prioritized - EC2 Fleet uses the priority that you assigned to each launch
   * template override, launching the highest priority first. Default: lowest-price
   */
  allocationStrategy?: AllocationStrategyPrioritized;
  capacityReservationOptions?: CapacityReservationOptionsRequest;
  /**
   * Indicates that the fleet uses a single instance type to launch all On-Demand Instances in the
   * fleet. Supported only for fleets of type instant.
   */
  singleInstanceType?: boolean;
  /**
   * Indicates that the fleet launches all On-Demand Instances into a single Availability Zone.
   * Supported only for fleets of type instant.
   */
  singleAvailabilityZone?: boolean;
  /**
   * The minimum target capacity for On-Demand Instances in the fleet. If this minimum capacity
   * isn't reached, no instances are launched. Constraints: Maximum value of 1000. Supported only
   * for fleets of type instant. At least one of the following must be specified:
   * SingleAvailabilityZone | SingleInstanceType
   */
  minTargetCapacity?: number;
  /**
   * The maximum amount per hour for On-Demand Instances that you're willing to pay. If your fleet
   * includes T instances that are configured as unlimited, and if their average CPU usage exceeds
   * the baseline utilization, you will incur a charge for surplus credits. The MaxTotalPrice does
   * not account for surplus credits, and, if you use surplus credits, your final cost might be
   * higher than what you specified for MaxTotalPrice. For more information, see Surplus credits can
   * incur charges in the Amazon EC2 User Guide.
   */
  maxTotalPrice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onDemandOptionsRequestSchema: Schema<OnDemandOptionsRequest> = s.object<OnDemandOptionsRequest>(
  {
    allocationStrategy: s.optional(s.lazy(() => allocationStrategyPrioritizedSchema)),
    capacityReservationOptions: s.optional(s.lazy(() => capacityReservationOptionsRequestSchema)),
    singleInstanceType: s.optional(s.boolean()),
    singleAvailabilityZone: s.optional(s.boolean()),
    minTargetCapacity: s.optional(s.int()),
    maxTotalPrice: s.optional(s.string()),
    _keysMap: {
      allocationStrategy: "AllocationStrategy",
      capacityReservationOptions: "CapacityReservationOptions",
      singleInstanceType: "SingleInstanceType",
      singleAvailabilityZone: "SingleAvailabilityZone",
      minTargetCapacity: "MinTargetCapacity",
      maxTotalPrice: "MaxTotalPrice",
    },
  },
  { additionalProperties: s.json() },
);
