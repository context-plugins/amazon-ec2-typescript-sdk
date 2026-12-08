import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledInstancesBlockDeviceMappingSchema,
  type ScheduledInstancesBlockDeviceMapping,
} from "./scheduled-instances-block-device-mapping.js";
import {
  scheduledInstancesIamInstanceProfileSchema,
  type ScheduledInstancesIamInstanceProfile,
} from "./scheduled-instances-iam-instance-profile.js";
import {
  scheduledInstancesMonitoringSchema,
  type ScheduledInstancesMonitoring,
} from "./scheduled-instances-monitoring.js";
import {
  scheduledInstancesNetworkInterfaceSchema,
  type ScheduledInstancesNetworkInterface,
} from "./scheduled-instances-network-interface.js";
import {
  scheduledInstancesPlacementSchema,
  type ScheduledInstancesPlacement,
} from "./scheduled-instances-placement.js";

export type ScheduledInstancesLaunchSpecification = {
  /** The block device mapping entries. */
  blockDeviceMappings?: ScheduledInstancesBlockDeviceMapping[];
  /**
   * Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated
   * throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O
   * performance. This optimization isn't available with all instance types. Additional usage
   * charges apply when using an EBS-optimized instance. Default: false
   */
  ebsOptimized?: boolean;
  iamInstanceProfile?: ScheduledInstancesIamInstanceProfile;
  /** The ID of the Amazon Machine Image (AMI). */
  imageId: string;
  /** The instance type. */
  instanceType?: string;
  /** The ID of the kernel. */
  kernelId?: string;
  /** The name of the key pair. */
  keyName?: string;
  monitoring?: ScheduledInstancesMonitoring;
  /** The network interfaces. */
  networkInterfaces?: ScheduledInstancesNetworkInterface[];
  placement?: ScheduledInstancesPlacement;
  /** The ID of the RAM disk. */
  ramdiskId?: string;
  /** The IDs of the security groups. */
  securityGroupIds?: string[];
  /** The ID of the subnet in which to launch the instances. */
  subnetId?: string;
  /** The base64-encoded MIME user data. */
  userData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesLaunchSpecificationSchema: Schema<ScheduledInstancesLaunchSpecification> =
  s.object<ScheduledInstancesLaunchSpecification>(
    {
      blockDeviceMappings: s.optional(s.array(s.lazy(() => scheduledInstancesBlockDeviceMappingSchema))),
      ebsOptimized: s.optional(s.boolean()),
      iamInstanceProfile: s.optional(s.lazy(() => scheduledInstancesIamInstanceProfileSchema)),
      imageId: s.string(),
      instanceType: s.optional(s.string()),
      kernelId: s.optional(s.string()),
      keyName: s.optional(s.string()),
      monitoring: s.optional(s.lazy(() => scheduledInstancesMonitoringSchema)),
      networkInterfaces: s.optional(s.array(s.lazy(() => scheduledInstancesNetworkInterfaceSchema))),
      placement: s.optional(s.lazy(() => scheduledInstancesPlacementSchema)),
      ramdiskId: s.optional(s.string()),
      securityGroupIds: s.optional(s.array(s.string())),
      subnetId: s.optional(s.string()),
      userData: s.optional(s.string()),
      _keysMap: {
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
        securityGroupIds: "SecurityGroupIds",
        subnetId: "SubnetId",
        userData: "UserData",
      },
    },
    { additionalProperties: s.json() },
  );
