import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";
import {
  instanceNetworkInterfaceSpecificationSchema,
  type InstanceNetworkInterfaceSpecification,
} from "./instance-network-interface-specification.js";
import { instanceRequirementsSchema, type InstanceRequirements } from "./instance-requirements.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";
import { spotFleetMonitoringSchema, type SpotFleetMonitoring } from "./spot-fleet-monitoring.js";
import {
  spotFleetTagSpecificationSchema,
  type SpotFleetTagSpecification,
} from "./spot-fleet-tag-specification.js";
import { spotPlacementSchema, type SpotPlacement } from "./spot-placement.js";

export type SpotFleetLaunchSpecification = {
  /** Deprecated. */
  addressingType?: string;
  /**
   * One or more block devices that are mapped to the Spot Instances. You can't specify both a
   * snapshot ID and an encryption value. This is because only blank volumes can be encrypted on
   * creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is
   * used for the volume encryption status.
   */
  blockDeviceMappings?: BlockDeviceMapping[];
  /**
   * Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated
   * throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O
   * performance. This optimization isn't available with all instance types. Additional usage
   * charges apply when using an EBS Optimized instance. Default: false
   */
  ebsOptimized?: boolean;
  iamInstanceProfile?: IamInstanceProfileSpecification;
  /** The ID of the AMI. */
  imageId?: string;
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /** The ID of the kernel. */
  kernelId?: string;
  /** The name of the key pair. */
  keyName?: string;
  monitoring?: SpotFleetMonitoring;
  /**
   * The network interfaces. SpotFleetLaunchSpecification does not support Elastic Fabric Adapter
   * (EFA). You must use LaunchTemplateConfig instead.
   */
  networkInterfaces?: InstanceNetworkInterfaceSpecification[];
  placement?: SpotPlacement;
  /**
   * The ID of the RAM disk. Some kernels require additional drivers at launch. Check the kernel
   * requirements for information about whether you need to specify a RAM disk. To find kernel
   * requirements, refer to the Amazon Web Services Resource Center and search for the kernel ID.
   */
  ramdiskId?: string;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   */
  spotPrice?: string;
  /**
   * The IDs of the subnets in which to launch the instances. To specify multiple subnets, separate
   * them using commas; for example, "subnet-1234abcdeexample1, subnet-0987cdef6example2". If you
   * specify a network interface, you must specify any subnets as part of the network interface
   * instead of using this parameter.
   */
  subnetId?: string;
  /**
   * The base64-encoded user data that instances use when starting up. User data is limited to 16
   * KB.
   */
  userData?: string;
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
  /** The tags to apply during creation. */
  tagSpecifications?: SpotFleetTagSpecification[];
  instanceRequirements?: InstanceRequirements;
  /**
   * The security groups. If you specify a network interface, you must specify any security groups
   * as part of the network interface instead of using this parameter.
   */
  securityGroups?: GroupIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFleetLaunchSpecificationSchema: Schema<SpotFleetLaunchSpecification> =
  s.object<SpotFleetLaunchSpecification>(
    {
      addressingType: s.optional(s.string()),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
      ebsOptimized: s.optional(s.boolean()),
      iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSpecificationSchema)),
      imageId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
      kernelId: s.optional(s.string()),
      keyName: s.optional(s.string()),
      monitoring: s.optional(s.lazy(() => spotFleetMonitoringSchema)),
      networkInterfaces: s.optional(s.array(s.lazy(() => instanceNetworkInterfaceSpecificationSchema))),
      placement: s.optional(s.lazy(() => spotPlacementSchema)),
      ramdiskId: s.optional(s.string()),
      spotPrice: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      userData: s.optional(s.string()),
      weightedCapacity: s.optional(s.float64()),
      tagSpecifications: s.optional(s.array(s.lazy(() => spotFleetTagSpecificationSchema))),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsSchema)),
      securityGroups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
      _keysMap: {
        addressingType: "AddressingType",
        blockDeviceMappings: "BlockDeviceMappings",
        ebsOptimized: "EbsOptimized",
        iamInstanceProfile: "IamInstanceProfile",
        imageId: "ImageId",
        instanceType: "InstanceType",
        kernelId: "KernelId",
        keyName: "KeyName",
        monitoring: "Monitoring",
        networkInterfaces: "NetworkInterfaces",
        placement: "Placement",
        ramdiskId: "RamdiskId",
        spotPrice: "SpotPrice",
        subnetId: "SubnetId",
        userData: "UserData",
        weightedCapacity: "WeightedCapacity",
        tagSpecifications: "TagSpecifications",
        instanceRequirements: "InstanceRequirements",
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
