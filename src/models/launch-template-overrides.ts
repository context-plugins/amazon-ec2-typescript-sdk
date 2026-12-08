import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceRequirementsSchema, type InstanceRequirements } from "./instance-requirements.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";

export type LaunchTemplateOverrides = {
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   */
  spotPrice?: string;
  /** The ID of the subnet in which to launch the instances. */
  subnetId?: string;
  /**
   * The Availability Zone in which to launch the instances. For example, us-east-2a. Either
   * AvailabilityZone or AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZone?: string;
  /**
   * The number of units provided by the specified instance type. These are the same units that you
   * chose to set the target capacity in terms of instances, or a performance characteristic such as
   * vCPUs, memory, or I/O. If the target capacity divided by this value is not a whole number,
   * Amazon EC2 rounds the number of instances to the next whole number. If this value is not
   * specified, the default is 1. When specifying weights, the price used in the lowestPrice and
   * priceCapacityOptimized allocation strategies is per unit hour (where the instance price is
   * divided by the specified weight). However, if
   */
  weightedCapacity?: number;
  /**
   * The priority for the launch template override. The highest priority is launched first. If
   * OnDemandAllocationStrategy is set to prioritized, Spot Fleet uses priority to determine which
   * launch template override to use first in fulfilling On-Demand capacity. If the Spot
   * AllocationStrategy is set to capacityOptimizedPrioritized, Spot Fleet uses priority on a
   * best-effort basis to determine which launch template override to use in fulfilling Spot
   * capacity, but optimizes for capacity first. Valid values are whole numbers starting at 0. The
   * lower the number, the higher the priority. If no number is se
   */
  priority?: number;
  instanceRequirements?: InstanceRequirements;
  /**
   * The ID of the Availability Zone in which to launch the instances. For example, use2-az1. Either
   * AvailabilityZone or AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateOverridesSchema: Schema<LaunchTemplateOverrides> =
  s.object<LaunchTemplateOverrides>(
    {
      instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
      spotPrice: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      weightedCapacity: s.optional(s.float64()),
      priority: s.optional(s.float64()),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsSchema)),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        instanceType: "InstanceType",
        spotPrice: "SpotPrice",
        subnetId: "SubnetId",
        availabilityZone: "AvailabilityZone",
        weightedCapacity: "WeightedCapacity",
        priority: "Priority",
        instanceRequirements: "InstanceRequirements",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
