import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activityStatusSchema, type ActivityStatus } from "./activity-status.js";
import { describeFleetErrorSchema, type DescribeFleetError } from "./describe-fleet-error.js";
import { describeFleetsInstancesSchema, type DescribeFleetsInstances } from "./describe-fleets-instances.js";
import {
  excessCapacityTerminationPolicyFleetDataSchema,
  type ExcessCapacityTerminationPolicyFleetData,
} from "./excess-capacity-termination-policy-fleet-data.js";
import {
  fleetLaunchTemplateConfigSchema,
  type FleetLaunchTemplateConfig,
} from "./fleet-launch-template-config.js";
import { fleetStateSchema, type FleetState } from "./fleet-state.js";
import { onDemandOptionsSchema, type OnDemandOptions } from "./on-demand-options.js";
import { reservedCapacityOptionsSchema, type ReservedCapacityOptions } from "./reserved-capacity-options.js";
import { spotOptionsSchema, type SpotOptions } from "./spot-options.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  targetCapacitySpecificationSchema,
  type TargetCapacitySpecification,
} from "./target-capacity-specification.js";
import { typeFleetDataSchema, type TypeFleetData } from "./type-fleet-data.js";

export type FleetData = {
  /**
   * The progress of the EC2 Fleet. For fleets of type instant, the status is fulfilled after all
   * requests are placed, regardless of whether target capacity is met (this is the only possible
   * status for instant fleets). For fleets of type request or maintain, the status is
   * pending_fulfillment after all requests are placed, fulfilled when the fleet size meets or
   * exceeds target capacity, pending_termination while instances are terminating when fleet size is
   * decreased, and error if there's an error.
   */
  activityStatus?: ActivityStatus;
  /** The creation date and time of the EC2 Fleet. */
  createTime?: Date;
  /** The ID of the EC2 Fleet. */
  fleetId?: string;
  /** The state of the EC2 Fleet. */
  fleetState?: FleetState;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency. Constraints: Maximum 64 ASCII characters
   */
  clientToken?: string;
  /**
   * Indicates whether running instances should be terminated if the target capacity of the EC2
   * Fleet is decreased below the current size of the EC2 Fleet. Supported only for fleets of type
   * maintain.
   */
  excessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicyFleetData;
  /** The number of units fulfilled by this request compared to the set target capacity. */
  fulfilledCapacity?: number;
  /**
   * The number of units fulfilled by this request compared to the set target On-Demand capacity.
   */
  fulfilledOnDemandCapacity?: number;
  /** The launch template and overrides. */
  launchTemplateConfigs?: FleetLaunchTemplateConfig[];
  targetCapacitySpecification?: TargetCapacitySpecification;
  /** Indicates whether running instances should be terminated when the EC2 Fleet expires. */
  terminateInstancesWithExpiration?: boolean;
  /**
   * The type of request. Indicates whether the EC2 Fleet only requests the target capacity, or also
   * attempts to maintain it. If you request a certain target capacity, EC2 Fleet only places the
   * required requests; it does not attempt to replenish instances if capacity is diminished, and it
   * does not submit requests in alternative capacity pools if capacity is unavailable. To maintain
   * a certain target capacity, EC2 Fleet places the required requests to meet this target capacity.
   * It also automatically replenishes any interrupted Spot Instances. Default: maintain.
   */
  type?: TypeFleetData;
  /**
   * The start date and time of the request, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). The
   * default is to start fulfilling the request immediately.
   */
  validFrom?: Date;
  /**
   * The end date and time of the request, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). At
   * this point, no new instance requests are placed or able to fulfill the request. The default end
   * date is 7 days from the current date.
   */
  validUntil?: Date;
  /**
   * Indicates whether EC2 Fleet should replace unhealthy Spot Instances. Supported only for fleets
   * of type maintain. For more information, see EC2 Fleet health checks in the Amazon EC2 User
   * Guide.
   */
  replaceUnhealthyInstances?: boolean;
  spotOptions?: SpotOptions;
  onDemandOptions?: OnDemandOptions;
  reservedCapacityOptions?: ReservedCapacityOptions;
  /** The tags for an EC2 Fleet resource. */
  tags?: Tag[];
  /**
   * Information about the instances that could not be launched by the fleet. Valid only when Type
   * is set to instant.
   */
  errors?: DescribeFleetError[];
  /**
   * Information about the instances that were launched by the fleet. Valid only when Type is set to
   * instant.
   */
  instances?: DescribeFleetsInstances[];
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetDataSchema: Schema<FleetData> = s.object<FleetData>(
  {
    activityStatus: s.optional(s.lazy(() => activityStatusSchema)),
    createTime: s.optional(s.dateTime()),
    fleetId: s.optional(s.string()),
    fleetState: s.optional(s.lazy(() => fleetStateSchema)),
    clientToken: s.optional(s.string()),
    excessCapacityTerminationPolicy: s.optional(s.lazy(() => excessCapacityTerminationPolicyFleetDataSchema)),
    fulfilledCapacity: s.optional(s.float64()),
    fulfilledOnDemandCapacity: s.optional(s.float64()),
    launchTemplateConfigs: s.optional(s.array(s.lazy(() => fleetLaunchTemplateConfigSchema))),
    targetCapacitySpecification: s.optional(s.lazy(() => targetCapacitySpecificationSchema)),
    terminateInstancesWithExpiration: s.optional(s.boolean()),
    type: s.optional(s.lazy(() => typeFleetDataSchema)),
    validFrom: s.optional(s.dateTime()),
    validUntil: s.optional(s.dateTime()),
    replaceUnhealthyInstances: s.optional(s.boolean()),
    spotOptions: s.optional(s.lazy(() => spotOptionsSchema)),
    onDemandOptions: s.optional(s.lazy(() => onDemandOptionsSchema)),
    reservedCapacityOptions: s.optional(s.lazy(() => reservedCapacityOptionsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    errors: s.optional(s.array(s.lazy(() => describeFleetErrorSchema))),
    instances: s.optional(s.array(s.lazy(() => describeFleetsInstancesSchema))),
    context: s.optional(s.string()),
    _keysMap: {
      activityStatus: "ActivityStatus",
      createTime: "CreateTime",
      fleetId: "FleetId",
      fleetState: "FleetState",
      clientToken: "ClientToken",
      excessCapacityTerminationPolicy: "ExcessCapacityTerminationPolicy",
      fulfilledCapacity: "FulfilledCapacity",
      fulfilledOnDemandCapacity: "FulfilledOnDemandCapacity",
      launchTemplateConfigs: "LaunchTemplateConfigs",
      targetCapacitySpecification: "TargetCapacitySpecification",
      terminateInstancesWithExpiration: "TerminateInstancesWithExpiration",
      type: "Type",
      validFrom: "ValidFrom",
      validUntil: "ValidUntil",
      replaceUnhealthyInstances: "ReplaceUnhealthyInstances",
      spotOptions: "SpotOptions",
      onDemandOptions: "OnDemandOptions",
      reservedCapacityOptions: "ReservedCapacityOptions",
      tags: "Tags",
      errors: "Errors",
      instances: "Instances",
      context: "Context",
    },
  },
  { additionalProperties: s.json() },
);
