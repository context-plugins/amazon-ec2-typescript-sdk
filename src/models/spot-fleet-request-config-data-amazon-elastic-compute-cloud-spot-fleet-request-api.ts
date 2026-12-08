import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategyAmazonElasticComputeCloudOperationsApiSchema,
  type AllocationStrategyAmazonElasticComputeCloudOperationsApi,
} from "./allocation-strategy-amazon-elastic-compute-cloud-operations-api.js";
import {
  excessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApiSchema,
  type ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi,
} from "./excess-capacity-termination-policy-amazon-elastic-compute-cloud-operations-api.js";
import {
  instanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./instance-interruption-behavior-amazon-elastic-compute-cloud-launch-template-version-api.js";
import { launchTemplateConfigSchema, type LaunchTemplateConfig } from "./launch-template-config.js";
import { loadBalancersConfigSchema, type LoadBalancersConfig } from "./load-balancers-config.js";
import {
  onDemandAllocationStrategySchema,
  type OnDemandAllocationStrategy,
} from "./on-demand-allocation-strategy.js";
import {
  spotFleetLaunchSpecificationSchema,
  type SpotFleetLaunchSpecification,
} from "./spot-fleet-launch-specification.js";
import {
  spotMaintenanceStrategiesSchema,
  type SpotMaintenanceStrategies,
} from "./spot-maintenance-strategies.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";
import {
  targetCapacityUnitTypeSpotFleetRequestConfigDataSchema,
  type TargetCapacityUnitTypeSpotFleetRequestConfigData,
} from "./target-capacity-unit-type-spot-fleet-request-config-data.js";
import {
  typeSpotFleetRequestConfigDataSchema,
  type TypeSpotFleetRequestConfigData,
} from "./type-spot-fleet-request-config-data.js";

export type SpotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApi = {
  /**
   * The strategy that determines how to allocate the target Spot Instance capacity across the Spot
   * Instance pools specified by the Spot Fleet launch configuration. For more information, see
   * Allocation strategies for Spot Instances in the Amazon EC2 User Guide. priceCapacityOptimized
   * (recommended) Spot Fleet identifies the pools with the highest capacity availability for the
   * number of instances that are launching. This means that we will request Spot Instances from the
   * pools that we believe have the lowest chance of interruption in the near term. Spot Fleet then
   * requests Spot Instances from the low
   */
  allocationStrategy?: AllocationStrategyAmazonElasticComputeCloudOperationsApi;
  /**
   * The order of the launch template overrides to use in fulfilling On-Demand capacity. If you
   * specify lowestPrice, Spot Fleet uses price to determine the order, launching the lowest price
   * first. If you specify prioritized, Spot Fleet uses the priority that you assign to each Spot
   * Fleet launch template override, launching the highest priority first. If you do not specify a
   * value, Spot Fleet defaults to lowestPrice.
   */
  onDemandAllocationStrategy?: OnDemandAllocationStrategy;
  spotMaintenanceStrategies?: SpotMaintenanceStrategies;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of your
   * listings. This helps to avoid duplicate listings. For more information, see Ensuring
   * Idempotency.
   */
  clientToken?: string;
  /**
   * Indicates whether running instances should be terminated if you decrease the target capacity of
   * the Spot Fleet request below the current size of the Spot Fleet. Supported only for fleets of
   * type maintain.
   */
  excessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi;
  /**
   * The number of units fulfilled by this request compared to the set target capacity. You cannot
   * set this value.
   */
  fulfilledCapacity?: number;
  /**
   * The number of On-Demand units fulfilled by this request compared to the set target On-Demand
   * capacity.
   */
  onDemandFulfilledCapacity?: number;
  /**
   * The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that grants the
   * Spot Fleet the permission to request, launch, terminate, and tag instances on your behalf. For
   * more information, see Spot Fleet prerequisites in the Amazon EC2 User Guide. Spot Fleet can
   * terminate Spot Instances on your behalf when you cancel its Spot Fleet request using
   * CancelSpotFleetRequests or when the Spot Fleet request expires, if you set
   * TerminateInstancesWithExpiration.
   */
  iamFleetRole: string;
  /**
   * The launch specifications for the Spot Fleet request. If you specify LaunchSpecifications, you
   * can't specify LaunchTemplateConfigs. If you include On-Demand capacity in your request, you
   * must use LaunchTemplateConfigs. If an AMI specified in a launch specification is deregistered
   * or disabled, no new instances can be launched from the AMI. For fleets of type maintain, the
   * target capacity will not be maintained.
   */
  launchSpecifications?: SpotFleetLaunchSpecification[];
  /**
   * The launch template and overrides. If you specify LaunchTemplateConfigs, you can't specify
   * LaunchSpecifications. If you include On-Demand capacity in your request, you must use
   * LaunchTemplateConfigs.
   */
  launchTemplateConfigs?: LaunchTemplateConfig[];
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   */
  spotPrice?: string;
  /**
   * The number of units to request for the Spot Fleet. You can choose to set the target capacity in
   * terms of instances or a performance characteristic that is important to your application
   * workload, such as vCPUs, memory, or I/O. If the request type is maintain, you can specify a
   * target capacity of 0 and add capacity later.
   */
  targetCapacity: number;
  /**
   * The number of On-Demand units to request. You can choose to set the target capacity in terms of
   * instances or a performance characteristic that is important to your application workload, such
   * as vCPUs, memory, or I/O. If the request type is maintain, you can specify a target capacity of
   * 0 and add capacity later.
   */
  onDemandTargetCapacity?: number;
  /**
   * The maximum amount per hour for On-Demand Instances that you're willing to pay. You can use the
   * onDemandMaxTotalPrice parameter, the spotMaxTotalPrice parameter, or both parameters to ensure
   * that your fleet cost does not exceed your budget. If you set a maximum price per hour for the
   * On-Demand Instances and Spot Instances in your request, Spot Fleet will launch instances until
   * it reaches the maximum amount you're willing to pay. When the maximum amount you're willing to
   * pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity.
   * If your fleet includes T insta
   */
  onDemandMaxTotalPrice?: string;
  /**
   * The maximum amount per hour for Spot Instances that you're willing to pay. You can use the
   * spotMaxTotalPrice parameter, the onDemandMaxTotalPrice parameter, or both parameters to ensure
   * that your fleet cost does not exceed your budget. If you set a maximum price per hour for the
   * On-Demand Instances and Spot Instances in your request, Spot Fleet will launch instances until
   * it reaches the maximum amount you're willing to pay. When the maximum amount you're willing to
   * pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity.
   * If your fleet includes T instances
   */
  spotMaxTotalPrice?: string;
  /**
   * Indicates whether running Spot Instances are terminated when the Spot Fleet request expires.
   */
  terminateInstancesWithExpiration?: boolean;
  /**
   * The type of request. Indicates whether the Spot Fleet only requests the target capacity or also
   * attempts to maintain it. When this value is request, the Spot Fleet only places the required
   * requests. It does not attempt to replenish Spot Instances if capacity is diminished, nor does
   * it submit requests in alternative Spot pools if capacity is not available. When this value is
   * maintain, the Spot Fleet maintains the target capacity. The Spot Fleet places the required
   * requests to meet capacity and automatically replenishes any interrupted instances. Default:
   * maintain. instant is listed but is not u
   */
  type?: TypeSpotFleetRequestConfigData;
  /**
   * The start date and time of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ). By default,
   * Amazon EC2 starts fulfilling the request immediately.
   */
  validFrom?: Date;
  /**
   * The end date and time of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ). After the end date
   * and time, no new Spot Instance requests are placed or able to fulfill the request. If no value
   * is specified, the Spot Fleet request remains until you cancel it.
   */
  validUntil?: Date;
  /** Indicates whether Spot Fleet should replace unhealthy instances. */
  replaceUnhealthyInstances?: boolean;
  /** The behavior when a Spot Instance is interrupted. The default is terminate. */
  instanceInterruptionBehavior?: InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi;
  loadBalancersConfig?: LoadBalancersConfig;
  /**
   * The number of Spot pools across which to allocate your target Spot capacity. Valid only when
   * Spot AllocationStrategy is set to lowest-price. Spot Fleet selects the cheapest Spot pools and
   * evenly allocates your target Spot capacity across the number of Spot pools that you specify.
   * Note that Spot Fleet attempts to draw Spot Instances from the number of pools that you specify
   * on a best effort basis. If a pool runs out of Spot capacity before fulfilling your target
   * capacity, Spot Fleet will continue to fulfill your request by drawing from the next cheapest
   * pool. To ensure that your target capacity
   */
  instancePoolsToUseCount?: number;
  /** Reserved. */
  context?: string;
  /**
   * The unit for the target capacity. You can specify this parameter only when using
   * attribute-based instance type selection. Default: units (the number of instances)
   */
  targetCapacityUnitType?: TargetCapacityUnitTypeSpotFleetRequestConfigData;
  /**
   * The key-value pair for tagging the Spot Fleet request on creation. The value for ResourceType
   * must be spot-fleet-request, otherwise the Spot Fleet request fails. To tag instances at launch,
   * specify the tags in the launch template (valid only if you use LaunchTemplateConfigs) or in the
   * SpotFleetTagSpecification (valid only if you use LaunchSpecifications). For information about
   * tagging after launch, see Tag your resources.
   */
  tagSpecifications?: TagSpecificationAmazonElasticComputeCloudFlowLogApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApiSchema: Schema<SpotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApi> =
  s.object<SpotFleetRequestConfigDataAmazonElasticComputeCloudSpotFleetRequestApi>(
    {
      allocationStrategy: s.optional(
        s.lazy(() => allocationStrategyAmazonElasticComputeCloudOperationsApiSchema),
      ),
      onDemandAllocationStrategy: s.optional(s.lazy(() => onDemandAllocationStrategySchema)),
      spotMaintenanceStrategies: s.optional(s.lazy(() => spotMaintenanceStrategiesSchema)),
      clientToken: s.optional(s.string()),
      excessCapacityTerminationPolicy: s.optional(
        s.lazy(() => excessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApiSchema),
      ),
      fulfilledCapacity: s.optional(s.float64()),
      onDemandFulfilledCapacity: s.optional(s.float64()),
      iamFleetRole: s.string(),
      launchSpecifications: s.optional(s.array(s.lazy(() => spotFleetLaunchSpecificationSchema))),
      launchTemplateConfigs: s.optional(s.array(s.lazy(() => launchTemplateConfigSchema))),
      spotPrice: s.optional(s.string()),
      targetCapacity: s.int(),
      onDemandTargetCapacity: s.optional(s.int()),
      onDemandMaxTotalPrice: s.optional(s.string()),
      spotMaxTotalPrice: s.optional(s.string()),
      terminateInstancesWithExpiration: s.optional(s.boolean()),
      type: s.optional(s.lazy(() => typeSpotFleetRequestConfigDataSchema)),
      validFrom: s.optional(s.dateTime()),
      validUntil: s.optional(s.dateTime()),
      replaceUnhealthyInstances: s.optional(s.boolean()),
      instanceInterruptionBehavior: s.optional(
        s.lazy(() => instanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      loadBalancersConfig: s.optional(s.lazy(() => loadBalancersConfigSchema)),
      instancePoolsToUseCount: s.optional(s.int()),
      context: s.optional(s.string()),
      targetCapacityUnitType: s.optional(
        s.lazy(() => targetCapacityUnitTypeSpotFleetRequestConfigDataSchema),
      ),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      _keysMap: {
        allocationStrategy: "AllocationStrategy",
        onDemandAllocationStrategy: "OnDemandAllocationStrategy",
        spotMaintenanceStrategies: "SpotMaintenanceStrategies",
        clientToken: "ClientToken",
        excessCapacityTerminationPolicy: "ExcessCapacityTerminationPolicy",
        fulfilledCapacity: "FulfilledCapacity",
        onDemandFulfilledCapacity: "OnDemandFulfilledCapacity",
        iamFleetRole: "IamFleetRole",
        launchSpecifications: "LaunchSpecifications",
        launchTemplateConfigs: "LaunchTemplateConfigs",
        spotPrice: "SpotPrice",
        targetCapacity: "TargetCapacity",
        onDemandTargetCapacity: "OnDemandTargetCapacity",
        onDemandMaxTotalPrice: "OnDemandMaxTotalPrice",
        spotMaxTotalPrice: "SpotMaxTotalPrice",
        terminateInstancesWithExpiration: "TerminateInstancesWithExpiration",
        type: "Type",
        validFrom: "ValidFrom",
        validUntil: "ValidUntil",
        replaceUnhealthyInstances: "ReplaceUnhealthyInstances",
        instanceInterruptionBehavior: "InstanceInterruptionBehavior",
        loadBalancersConfig: "LoadBalancersConfig",
        instancePoolsToUseCount: "InstancePoolsToUseCount",
        context: "Context",
        targetCapacityUnitType: "TargetCapacityUnitType",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
