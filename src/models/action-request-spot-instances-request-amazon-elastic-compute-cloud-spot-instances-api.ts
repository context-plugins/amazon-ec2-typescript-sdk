import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceInterruptionBehaviorVariantIkysgySchema,
  type InstanceInterruptionBehaviorVariantIkysgy,
} from "./instance-interruption-behavior-variant-ikysgy.js";
import {
  requestSpotLaunchSpecificationSchema,
  type RequestSpotLaunchSpecification,
} from "./request-spot-launch-specification.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { typeVariantXbltgbSchema, type TypeVariantXbltgb } from "./type-variant-xbltgb.js";

export type ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi = {
  /** @default "RequestSpotInstances" */
  action?: "RequestSpotInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  launchSpecification?: RequestSpotLaunchSpecification;
  /**
   * The key-value pair for tagging the Spot Instance request on creation. The value for
   * ResourceType must be spot-instances-request, otherwise the Spot Instance request fails. To tag
   * the Spot Instance request after it has been created, see CreateTags.
   */
  tagSpecifications?: TagSpecification[];
  /** The behavior when a Spot Instance is interrupted. The default is terminate. */
  instanceInterruptionBehavior?: InstanceInterruptionBehaviorVariantIkysgy;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   */
  spotPrice?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency in Amazon EC2 API requests in the Amazon EC2
   * User Guide.
   */
  clientToken?: string;
  /** The maximum number of Spot Instances to launch. Default: 1 */
  instanceCount?: number;
  /** The Spot Instance request type. Default: one-time */
  type?: TypeVariantXbltgb;
  /**
   * The start date of the request. If this is a one-time request, the request becomes active at
   * this date and time and remains active until all instances launch, the request expires, or the
   * request is canceled. If the request is persistent, the request becomes active at this date and
   * time and remains active until it expires or is canceled. The specified start date and time
   * cannot be equal to the current date and time. You must specify a start date and time that
   * occurs after the current date and time.
   */
  validFrom?: Date;
  /**
   * The end date of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ). For a persistent request,
   * the request remains active until the ValidUntil date and time is reached. Otherwise, the
   * request remains active until you cancel it. For a one-time request, the request remains active
   * until all instances launch, the request is canceled, or the ValidUntil date and time is
   * reached. By default, the request is valid for 7 days from the date the request was created.
   */
  validUntil?: Date;
  /**
   * The instance launch group. Launch groups are Spot Instances that launch together and terminate
   * together. Default: Instances are launched and terminated individually
   */
  launchGroup?: string;
  /**
   * The user-specified name for a logical grouping of requests. When you specify an Availability
   * Zone group in a Spot Instance request, all Spot Instances in the request are launched in the
   * same Availability Zone. Instance proximity is maintained with this parameter, but the choice of
   * Availability Zone is not. The group applies only to requests for Spot Instances of the same
   * instance type. Any additional Spot Instance requests that are specified with the same
   * Availability Zone group name are launched in that same Availability Zone, as long as at least
   * one instance from the group is still active. I
   */
  availabilityZoneGroup?: string;
  /** Deprecated. */
  blockDurationMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApiSchema: Schema<ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi> =
  s.object<ActionRequestSpotInstancesRequestAmazonElasticComputeCloudSpotInstancesApi>(
    {
      action: s.defaulted(s.literal("RequestSpotInstances"), "RequestSpotInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      launchSpecification: s.optional(s.lazy(() => requestSpotLaunchSpecificationSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      instanceInterruptionBehavior: s.optional(s.lazy(() => instanceInterruptionBehaviorVariantIkysgySchema)),
      dryRun: s.optional(s.boolean()),
      spotPrice: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      instanceCount: s.optional(s.int()),
      type: s.optional(s.lazy(() => typeVariantXbltgbSchema)),
      validFrom: s.optional(s.dateTime()),
      validUntil: s.optional(s.dateTime()),
      launchGroup: s.optional(s.string()),
      availabilityZoneGroup: s.optional(s.string()),
      blockDurationMinutes: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        launchSpecification: "LaunchSpecification",
        tagSpecifications: "TagSpecifications",
        instanceInterruptionBehavior: "InstanceInterruptionBehavior",
        dryRun: "DryRun",
        spotPrice: "SpotPrice",
        clientToken: "ClientToken",
        instanceCount: "InstanceCount",
        type: "Type",
        validFrom: "ValidFrom",
        validUntil: "ValidUntil",
        launchGroup: "LaunchGroup",
        availabilityZoneGroup: "AvailabilityZoneGroup",
        blockDurationMinutes: "BlockDurationMinutes",
      },
    },
    { additionalProperties: s.json() },
  );
