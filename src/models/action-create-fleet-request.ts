import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  excessCapacityTerminationPolicySchema,
  type ExcessCapacityTerminationPolicy,
} from "./excess-capacity-termination-policy.js";
import {
  fleetLaunchTemplateConfigRequestSchema,
  type FleetLaunchTemplateConfigRequest,
} from "./fleet-launch-template-config-request.js";
import { onDemandOptionsRequestSchema, type OnDemandOptionsRequest } from "./on-demand-options-request.js";
import {
  reservedCapacityOptionsRequestSchema,
  type ReservedCapacityOptionsRequest,
} from "./reserved-capacity-options-request.js";
import { spotOptionsRequestSchema, type SpotOptionsRequest } from "./spot-options-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  targetCapacitySpecificationRequestSchema,
  type TargetCapacitySpecificationRequest,
} from "./target-capacity-specification-request.js";
import {
  typeAmazonElasticComputeCloudFleetApiSchema,
  type TypeAmazonElasticComputeCloudFleetApi,
} from "./type-amazon-elastic-compute-cloud-fleet-api.js";

export type ActionCreateFleetRequest = {
  /** @default "CreateFleet" */
  action?: "CreateFleet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If
   * you do not specify a client token, a randomly generated token is used for the request to ensure
   * idempotency. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  spotOptions?: SpotOptionsRequest;
  onDemandOptions?: OnDemandOptionsRequest;
  reservedCapacityOptions?: ReservedCapacityOptionsRequest;
  /**
   * Indicates whether running instances should be terminated if the total target capacity of the
   * EC2 Fleet is decreased below the current size of the EC2 Fleet. Supported only for fleets of
   * type maintain.
   */
  excessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicy;
  /** The configuration for the EC2 Fleet. */
  launchTemplateConfigs: FleetLaunchTemplateConfigRequest[];
  targetCapacitySpecification: TargetCapacitySpecificationRequest;
  /** Indicates whether running instances should be terminated when the EC2 Fleet expires. */
  terminateInstancesWithExpiration?: boolean;
  /**
   * The fleet type. The default value is maintain. maintain - The EC2 Fleet places an asynchronous
   * request for your desired capacity, and continues to maintain your desired Spot capacity by
   * replenishing interrupted Spot Instances. request - The EC2 Fleet places an asynchronous
   * one-time request for your desired capacity, but does submit Spot requests in alternative
   * capacity pools if Spot capacity is unavailable, and does not maintain Spot capacity if Spot
   * Instances are interrupted. instant - The EC2 Fleet places a synchronous one-time request for
   * your desired capacity, and returns errors for any in
   */
  type?: TypeAmazonElasticComputeCloudFleetApi;
  /**
   * The start date and time of the request, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). The
   * default is to start fulfilling the request immediately.
   */
  validFrom?: Date;
  /**
   * The end date and time of the request, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). At
   * this point, no new EC2 Fleet requests are placed or able to fulfill the request. If no value is
   * specified, the request remains until you cancel it.
   */
  validUntil?: Date;
  /**
   * Indicates whether EC2 Fleet should replace unhealthy Spot Instances. Supported only for fleets
   * of type maintain. For more information, see EC2 Fleet health checks in the Amazon EC2 User
   * Guide.
   */
  replaceUnhealthyInstances?: boolean;
  /**
   * The key-value pair for tagging the EC2 Fleet request on creation. For more information, see Tag
   * your resources. If the fleet type is instant, specify a resource type of fleet to tag the
   * fleet, instance to tag the instances at launch, volume to tag the volumes at launch, or
   * network-interface to tag the network interfaces at launch. If the fleet type is maintain or
   * request, specify a resource type of fleet to tag the fleet. You cannot specify a resource type
   * of instance, volume, or network-interface. To tag instances at launch, specify the tags in a
   * launch template.
   */
  tagSpecifications?: TagSpecification[];
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateFleetRequestSchema: Schema<ActionCreateFleetRequest> =
  s.object<ActionCreateFleetRequest>(
    {
      action: s.defaulted(s.literal("CreateFleet"), "CreateFleet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      spotOptions: s.optional(s.lazy(() => spotOptionsRequestSchema)),
      onDemandOptions: s.optional(s.lazy(() => onDemandOptionsRequestSchema)),
      reservedCapacityOptions: s.optional(s.lazy(() => reservedCapacityOptionsRequestSchema)),
      excessCapacityTerminationPolicy: s.optional(s.lazy(() => excessCapacityTerminationPolicySchema)),
      launchTemplateConfigs: s.array(s.lazy(() => fleetLaunchTemplateConfigRequestSchema)),
      targetCapacitySpecification: targetCapacitySpecificationRequestSchema,
      terminateInstancesWithExpiration: s.optional(s.boolean()),
      type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudFleetApiSchema)),
      validFrom: s.optional(s.dateTime()),
      validUntil: s.optional(s.dateTime()),
      replaceUnhealthyInstances: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      context: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        spotOptions: "SpotOptions",
        onDemandOptions: "OnDemandOptions",
        reservedCapacityOptions: "ReservedCapacityOptions",
        excessCapacityTerminationPolicy: "ExcessCapacityTerminationPolicy",
        launchTemplateConfigs: "LaunchTemplateConfigs",
        targetCapacitySpecification: "TargetCapacitySpecification",
        terminateInstancesWithExpiration: "TerminateInstancesWithExpiration",
        type: "Type",
        validFrom: "ValidFrom",
        validUntil: "ValidUntil",
        replaceUnhealthyInstances: "ReplaceUnhealthyInstances",
        tagSpecifications: "TagSpecifications",
        context: "Context",
      },
    },
    { additionalProperties: s.json() },
  );
