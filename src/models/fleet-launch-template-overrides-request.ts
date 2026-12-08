import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetBlockDeviceMappingRequestSchema,
  type FleetBlockDeviceMappingRequest,
} from "./fleet-block-device-mapping-request.js";
import {
  fleetIamInstanceProfileSpecificationRequestSchema,
  type FleetIamInstanceProfileSpecificationRequest,
} from "./fleet-iam-instance-profile-specification-request.js";
import {
  fleetInstanceMetadataOptionsRequestSchema,
  type FleetInstanceMetadataOptionsRequest,
} from "./fleet-instance-metadata-options-request.js";
import {
  instanceRequirementsRequestSchema,
  type InstanceRequirementsRequest,
} from "./instance-requirements-request.js";
import {
  instanceTypeAmazonElasticComputeCloudFleetApiSchema,
  type InstanceTypeAmazonElasticComputeCloudFleetApi,
} from "./instance-type-amazon-elastic-compute-cloud-fleet-api.js";
import { placementSchema, type Placement } from "./placement.js";

export type FleetLaunchTemplateOverridesRequest = {
  /**
   * The instance type. mac1.metal is not supported as a launch template override. If you specify
   * InstanceType, you can't specify InstanceRequirements.
   */
  instanceType?: InstanceTypeAmazonElasticComputeCloudFleetApi;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   * If you specify a maximum price, it must be more than USD $0.001. Specifying a value below USD
   * $0.001 will result in an InvalidParameterValue error message.
   */
  maxPrice?: string;
  /**
   * The IDs of the subnets in which to launch the instances. Separate multiple subnet IDs using
   * commas (for example, subnet-1234abcdeexample1, subnet-0987cdef6example2). A request of type
   * instant can have only one subnet ID.
   */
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
   * specified, the default is 1. When specifying weights, the price used in the lowest-price and
   * price-capacity-optimized allocation strategies is per unit hour (where the instance price is
   * divided by the specified weight). However,
   */
  weightedCapacity?: number;
  /**
   * The priority for the launch template override. The highest priority is launched first. If the
   * On-Demand AllocationStrategy is set to prioritized, EC2 Fleet uses priority to determine which
   * launch template override to use first in fulfilling On-Demand capacity. If the Spot
   * AllocationStrategy is set to capacity-optimized-prioritized, EC2 Fleet uses priority on a
   * best-effort basis to determine which launch template override to use in fulfilling Spot
   * capacity, but optimizes for capacity first. Valid values are whole numbers starting at 0. The
   * lower the number, the higher the priority. If no number
   */
  priority?: number;
  placement?: Placement;
  /**
   * The name of the key pair to use for the instances. Supported only for fleets of type instant.
   * For more information, see Amazon EC2 key pairs in the Amazon EC2 User Guide.
   */
  keyName?: string;
  /**
   * The block device mappings, which define the EBS volumes and instance store volumes to attach to
   * the instance at launch. Supported only for fleets of type instant. For more information, see
   * Block device mappings for volumes on Amazon EC2 instances in the Amazon EC2 User Guide.
   */
  blockDeviceMappings?: FleetBlockDeviceMappingRequest[];
  iamInstanceProfile?: FleetIamInstanceProfileSpecificationRequest;
  metadataOptions?: FleetInstanceMetadataOptionsRequest;
  instanceRequirements?: InstanceRequirementsRequest;
  /**
   * The ID of the AMI in the format ami-17characters00000. Alternatively, you can specify a Systems
   * Manager parameter, using one of the following formats. The Systems Manager parameter will
   * resolve to an AMI ID on launch. To reference a public parameter: resolve:ssm:public-parameter
   * To reference a parameter stored in the same account: resolve:ssm:parameter-name
   * resolve:ssm:parameter-name:version-number resolve:ssm:parameter-name:label To reference a
   * parameter shared from another Amazon Web Services account: resolve:ssm:parameter-ARN
   * resolve:ssm:parameter-ARN:version-number resolve:ssm:parameter-AR
   */
  imageId?: string;
  /**
   * The ID of the Availability Zone in which to launch the instances. For example, use2-az1. Either
   * AvailabilityZone or AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetLaunchTemplateOverridesRequestSchema: Schema<FleetLaunchTemplateOverridesRequest> =
  s.object<FleetLaunchTemplateOverridesRequest>(
    {
      instanceType: s.optional(s.lazy(() => instanceTypeAmazonElasticComputeCloudFleetApiSchema)),
      maxPrice: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      weightedCapacity: s.optional(s.float64()),
      priority: s.optional(s.float64()),
      placement: s.optional(s.lazy(() => placementSchema)),
      keyName: s.optional(s.string()),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => fleetBlockDeviceMappingRequestSchema))),
      iamInstanceProfile: s.optional(s.lazy(() => fleetIamInstanceProfileSpecificationRequestSchema)),
      metadataOptions: s.optional(s.lazy(() => fleetInstanceMetadataOptionsRequestSchema)),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
      imageId: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        instanceType: "InstanceType",
        maxPrice: "MaxPrice",
        subnetId: "SubnetId",
        availabilityZone: "AvailabilityZone",
        weightedCapacity: "WeightedCapacity",
        priority: "Priority",
        placement: "Placement",
        keyName: "KeyName",
        blockDeviceMappings: "BlockDeviceMappings",
        iamInstanceProfile: "IamInstanceProfile",
        metadataOptions: "MetadataOptions",
        instanceRequirements: "InstanceRequirements",
        imageId: "ImageId",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
