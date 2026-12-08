import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceInterruptionBehaviorLaunchTemplateSpotMarketOptionsSchema,
  type InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions,
} from "./instance-interruption-behavior-launch-template-spot-market-options.js";
import { launchSpecificationSchema, type LaunchSpecification } from "./launch-specification.js";
import {
  productDescriptionSpotInstanceRequestSchema,
  type ProductDescriptionSpotInstanceRequest,
} from "./product-description-spot-instance-request.js";
import { spotInstanceStateFaultSchema, type SpotInstanceStateFault } from "./spot-instance-state-fault.js";
import { spotInstanceStatusSchema, type SpotInstanceStatus } from "./spot-instance-status.js";
import {
  stateSpotInstanceRequestSchema,
  type StateSpotInstanceRequest,
} from "./state-spot-instance-request.js";
import { tagSchema, type Tag } from "./tag.js";
import { typeSpotInstanceRequestSchema, type TypeSpotInstanceRequest } from "./type-spot-instance-request.js";

export type SpotInstanceRequest = {
  /** Deprecated. */
  actualBlockHourlyPrice?: string;
  /**
   * The Availability Zone group. If you specify the same Availability Zone group for all Spot
   * Instance requests, all Spot Instances are launched in the same Availability Zone.
   */
  availabilityZoneGroup?: string;
  /** Deprecated. */
  blockDurationMinutes?: number;
  /**
   * The date and time when the Spot Instance request was created, in UTC format (for example,
   * YYYY-MM-DDTHH:MM:SSZ).
   */
  createTime?: Date;
  fault?: SpotInstanceStateFault;
  /** The instance ID, if an instance has been launched to fulfill the Spot Instance request. */
  instanceId?: string;
  /**
   * The instance launch group. Launch groups are Spot Instances that launch together and terminate
   * together.
   */
  launchGroup?: string;
  launchSpecification?: LaunchSpecification;
  /**
   * The Availability Zone in which the request is launched. Either launchedAvailabilityZone or
   * launchedAvailabilityZoneId can be specified, but not both
   */
  launchedAvailabilityZone?: string;
  /**
   * The ID of the Availability Zone in which the request is launched. Either
   * launchedAvailabilityZone or launchedAvailabilityZoneId can be specified, but not both
   */
  launchedAvailabilityZoneId?: string;
  /** The product description associated with the Spot Instance. */
  productDescription?: ProductDescriptionSpotInstanceRequest;
  /** The ID of the Spot Instance request. */
  spotInstanceRequestId?: string;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   */
  spotPrice?: string;
  /**
   * The state of the Spot Instance request. Spot request status information helps track your Spot
   * Instance requests. For more information, see Spot request status in the Amazon EC2 User Guide.
   */
  state?: StateSpotInstanceRequest;
  status?: SpotInstanceStatus;
  /** Any tags assigned to the resource. */
  tags?: Tag[];
  /** The Spot Instance request type. */
  type?: TypeSpotInstanceRequest;
  /**
   * The start date of the request, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). The request
   * becomes active at this date and time.
   */
  validFrom?: Date;
  /**
   * The end date of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ). For a persistent request,
   * the request remains active until the validUntil date and time is reached. Otherwise, the
   * request remains active until you cancel it. For a one-time request, the request remains active
   * until all instances launch, the request is canceled, or the validUntil date and time is
   * reached. By default, the request is valid for 7 days from the date the request was created.
   */
  validUntil?: Date;
  /** The behavior when a Spot Instance is interrupted. */
  instanceInterruptionBehavior?: InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotInstanceRequestSchema: Schema<SpotInstanceRequest> = s.object<SpotInstanceRequest>(
  {
    actualBlockHourlyPrice: s.optional(s.string()),
    availabilityZoneGroup: s.optional(s.string()),
    blockDurationMinutes: s.optional(s.int()),
    createTime: s.optional(s.dateTime()),
    fault: s.optional(s.lazy(() => spotInstanceStateFaultSchema)),
    instanceId: s.optional(s.string()),
    launchGroup: s.optional(s.string()),
    launchSpecification: s.optional(s.lazy(() => launchSpecificationSchema)),
    launchedAvailabilityZone: s.optional(s.string()),
    launchedAvailabilityZoneId: s.optional(s.string()),
    productDescription: s.optional(s.lazy(() => productDescriptionSpotInstanceRequestSchema)),
    spotInstanceRequestId: s.optional(s.string()),
    spotPrice: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSpotInstanceRequestSchema)),
    status: s.optional(s.lazy(() => spotInstanceStatusSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    type: s.optional(s.lazy(() => typeSpotInstanceRequestSchema)),
    validFrom: s.optional(s.dateTime()),
    validUntil: s.optional(s.dateTime()),
    instanceInterruptionBehavior: s.optional(
      s.lazy(() => instanceInterruptionBehaviorLaunchTemplateSpotMarketOptionsSchema),
    ),
    _keysMap: {
      actualBlockHourlyPrice: "ActualBlockHourlyPrice",
      availabilityZoneGroup: "AvailabilityZoneGroup",
      blockDurationMinutes: "BlockDurationMinutes",
      createTime: "CreateTime",
      fault: "Fault",
      instanceId: "InstanceId",
      launchGroup: "LaunchGroup",
      launchSpecification: "LaunchSpecification",
      launchedAvailabilityZone: "LaunchedAvailabilityZone",
      launchedAvailabilityZoneId: "LaunchedAvailabilityZoneId",
      productDescription: "ProductDescription",
      spotInstanceRequestId: "SpotInstanceRequestId",
      spotPrice: "SpotPrice",
      state: "State",
      status: "Status",
      tags: "Tags",
      type: "Type",
      validFrom: "ValidFrom",
      validUntil: "ValidUntil",
      instanceInterruptionBehavior: "InstanceInterruptionBehavior",
    },
  },
  { additionalProperties: s.json() },
);
