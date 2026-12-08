import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";
import {
  instanceNetworkInterfaceSpecificationSchema,
  type InstanceNetworkInterfaceSpecification,
} from "./instance-network-interface-specification.js";
import {
  instanceTypeVariantOztyroSchema,
  type InstanceTypeVariantOztyro,
} from "./instance-type-variant-oztyro.js";
import {
  runInstancesMonitoringEnabledSchema,
  type RunInstancesMonitoringEnabled,
} from "./run-instances-monitoring-enabled.js";
import { spotPlacementSchema, type SpotPlacement } from "./spot-placement.js";

export type RequestSpotLaunchSpecification = {
  /** The IDs of the security groups. */
  securityGroupIds?: string[];
  /** Not supported. */
  securityGroups?: string[];
  /** Deprecated. */
  addressingType?: string;
  /**
   * The block device mapping entries. You can't specify both a snapshot ID and an encryption value.
   * This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for
   * a volume, it is not blank and its encryption status is used for the volume encryption status.
   */
  blockDeviceMappings?: BlockDeviceMapping[];
  /**
   * Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated
   * throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O
   * performance. This optimization isn't available with all instance types. Additional usage
   * charges apply when using an EBS Optimized instance. Default: false
   */
  ebsOptimized?: boolean;
  iamInstanceProfile?: IamInstanceProfileSpecification;
  /** The ID of the AMI. */
  imageId?: string;
  /** The instance type. Only one instance type can be specified. */
  instanceType?: InstanceTypeVariantOztyro;
  /** The ID of the kernel. */
  kernelId?: string;
  /** The name of the key pair. */
  keyName?: string;
  monitoring?: RunInstancesMonitoringEnabled;
  /**
   * The network interfaces. If you specify a network interface, you must specify subnet IDs and
   * security group IDs using the network interface.
   */
  networkInterfaces?: InstanceNetworkInterfaceSpecification[];
  placement?: SpotPlacement;
  /** The ID of the RAM disk. */
  ramdiskId?: string;
  /** The ID of the subnet in which to launch the instance. */
  subnetId?: string;
  /**
   * The base64-encoded user data that instances use when starting up. User data is limited to 16
   * KB.
   */
  userData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestSpotLaunchSpecificationSchema: Schema<RequestSpotLaunchSpecification> =
  s.object<RequestSpotLaunchSpecification>(
    {
      securityGroupIds: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
      addressingType: s.optional(s.string()),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
      ebsOptimized: s.optional(s.boolean()),
      iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSpecificationSchema)),
      imageId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantOztyroSchema)),
      kernelId: s.optional(s.string()),
      keyName: s.optional(s.string()),
      monitoring: s.optional(s.lazy(() => runInstancesMonitoringEnabledSchema)),
      networkInterfaces: s.optional(s.array(s.lazy(() => instanceNetworkInterfaceSpecificationSchema))),
      placement: s.optional(s.lazy(() => spotPlacementSchema)),
      ramdiskId: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      userData: s.optional(s.string()),
      _keysMap: {
        securityGroupIds: "SecurityGroupIds",
        securityGroups: "SecurityGroups",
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
        subnetId: "SubnetId",
        userData: "UserData",
      },
    },
    { additionalProperties: s.json() },
  );
