import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import {
  capacityReservationSpecificationSchema,
  type CapacityReservationSpecification,
} from "./capacity-reservation-specification.js";
import { cpuOptionsRequestSchema, type CpuOptionsRequest } from "./cpu-options-request.js";
import {
  creditSpecificationRequestSchema,
  type CreditSpecificationRequest,
} from "./credit-specification-request.js";
import { elasticGpuSpecificationSchema, type ElasticGpuSpecification } from "./elastic-gpu-specification.js";
import {
  elasticInferenceAcceleratorSchema,
  type ElasticInferenceAccelerator,
} from "./elastic-inference-accelerator.js";
import { enclaveOptionsRequestSchema, type EnclaveOptionsRequest } from "./enclave-options-request.js";
import {
  hibernationOptionsRequestSchema,
  type HibernationOptionsRequest,
} from "./hibernation-options-request.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";
import {
  instanceInitiatedShutdownBehaviorVariantTfjxclSchema,
  type InstanceInitiatedShutdownBehaviorVariantTfjxcl,
} from "./instance-initiated-shutdown-behavior-variant-tfjxcl.js";
import { instanceIpv6AddressSchema, type InstanceIpv6Address } from "./instance-ipv6-address.js";
import {
  instanceMaintenanceOptionsRequestSchema,
  type InstanceMaintenanceOptionsRequest,
} from "./instance-maintenance-options-request.js";
import {
  instanceMarketOptionsRequestSchema,
  type InstanceMarketOptionsRequest,
} from "./instance-market-options-request.js";
import {
  instanceMetadataOptionsRequestSchema,
  type InstanceMetadataOptionsRequest,
} from "./instance-metadata-options-request.js";
import {
  instanceNetworkInterfaceSpecificationSchema,
  type InstanceNetworkInterfaceSpecification,
} from "./instance-network-interface-specification.js";
import {
  instanceNetworkPerformanceOptionsRequestSchema,
  type InstanceNetworkPerformanceOptionsRequest,
} from "./instance-network-performance-options-request.js";
import {
  instanceSecondaryInterfaceSpecificationRequestSchema,
  type InstanceSecondaryInterfaceSpecificationRequest,
} from "./instance-secondary-interface-specification-request.js";
import {
  instanceTypeVariantXzsykrSchema,
  type InstanceTypeVariantXzsykr,
} from "./instance-type-variant-xzsykr.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";
import {
  licenseConfigurationRequestSchema,
  type LicenseConfigurationRequest,
} from "./license-configuration-request.js";
import { operatorRequestSchema, type OperatorRequest } from "./operator-request.js";
import { placementSchema, type Placement } from "./placement.js";
import {
  privateDnsNameOptionsRequestSchema,
  type PrivateDnsNameOptionsRequest,
} from "./private-dns-name-options-request.js";
import {
  runInstancesMonitoringEnabledSchema,
  type RunInstancesMonitoringEnabled,
} from "./run-instances-monitoring-enabled.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionRunInstancesRequest = {
  /** @default "RunInstances" */
  action?: "RunInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The block device mapping, which defines the EBS volumes and instance store volumes to attach to
   * the instance at launch. For more information, see Block device mappings in the Amazon EC2 User
   * Guide.
   */
  blockDeviceMappings?: BlockDeviceMapping[];
  /**
   * The ID of the AMI. An AMI ID is required to launch an instance and must be specified here or in
   * a launch template.
   */
  imageId?: string;
  /** The instance type. For more information, see Amazon EC2 Instance Types Guide. */
  instanceType?: InstanceTypeVariantXzsykr;
  /**
   * The number of IPv6 addresses to associate with the primary network interface. Amazon EC2
   * chooses the IPv6 addresses from the range of your subnet. You cannot specify this option and
   * the option to assign specific IPv6 addresses in the same request. You can specify this option
   * if you've specified a minimum number of instances to launch. You cannot specify this option and
   * the network interfaces option in the same request.
   */
  ipv6AddressCount?: number;
  /**
   * The IPv6 addresses from the range of the subnet to associate with the primary network
   * interface. You cannot specify this option and the option to assign a number of IPv6 addresses
   * in the same request. You cannot specify this option if you've specified a minimum number of
   * instances to launch. You cannot specify this option and the network interfaces option in the
   * same request.
   */
  ipv6Addresses?: InstanceIpv6Address[];
  /**
   * The ID of the kernel. We recommend that you use PV-GRUB instead of kernels and RAM disks. For
   * more information, see PV-GRUB in the Amazon EC2 User Guide.
   */
  kernelId?: string;
  /**
   * The name of the key pair. For more information, see Create a key pair for your EC2 instance. If
   * you do not specify a key pair, you can't connect to the instance unless you choose an AMI that
   * is configured to allow users another way to log in.
   */
  keyName?: string;
  /**
   * The maximum number of instances to launch. If you specify a value that is more capacity than
   * Amazon EC2 can launch in the target Availability Zone, Amazon EC2 launches the largest possible
   * number of instances above the specified minimum count. Constraints: Between 1 and the quota for
   * the specified instance type for your account for this Region. For more information, see Amazon
   * EC2 instance type quotas.
   */
  maxCount: number;
  /**
   * The minimum number of instances to launch. If you specify a value that is more capacity than
   * Amazon EC2 can provide in the target Availability Zone, Amazon EC2 does not launch any
   * instances. Constraints: Between 1 and the quota for the specified instance type for your
   * account for this Region. For more information, see Amazon EC2 instance type quotas.
   */
  minCount: number;
  monitoring?: RunInstancesMonitoringEnabled;
  placement?: Placement;
  /**
   * The ID of the RAM disk to select. Some kernels require additional drivers at launch. Check the
   * kernel requirements for information about whether you need to specify a RAM disk. To find
   * kernel requirements, go to the Amazon Web Services Resource Center and search for the kernel
   * ID. We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information,
   * see PV-GRUB in the Amazon EC2 User Guide.
   */
  ramdiskId?: string;
  /**
   * The IDs of the security groups. If you specify a network interface, you must specify any
   * security groups as part of the network interface instead of using this parameter.
   */
  securityGroupIds?: string[];
  /**
   * [Default VPC] The names of the security groups. If you specify a network interface, you must
   * specify any security groups as part of the network interface instead of using this parameter.
   * Default: Amazon EC2 uses the default security group.
   */
  securityGroups?: string[];
  /**
   * The ID of the subnet to launch the instance into. If you specify a network interface, you must
   * specify any subnets as part of the network interface instead of using this parameter.
   */
  subnetId?: string;
  /**
   * The user data to make available to the instance. User data must be base64-encoded. Depending on
   * the tool or SDK that you're using, the base64-encoding might be performed for you. For more
   * information, see Run commands at launch using instance user data.
   */
  userData?: string;
  /**
   * An elastic GPU to associate with the instance. Amazon Elastic Graphics reached end of life on
   * January 8, 2024.
   */
  elasticGpuSpecification?: ElasticGpuSpecification[];
  /**
   * An elastic inference accelerator to associate with the instance. Amazon Elastic Inference is no
   * longer available.
   */
  elasticInferenceAccelerators?: ElasticInferenceAccelerator[];
  /**
   * The tags to apply to the resources that are created during instance launch. You can specify
   * tags for the following resources only: Instances Volumes Spot Instance requests Network
   * interfaces To tag a resource after it has been created, see CreateTags.
   */
  tagSpecifications?: TagSpecification[];
  launchTemplate?: LaunchTemplateSpecification;
  instanceMarketOptions?: InstanceMarketOptionsRequest;
  creditSpecification?: CreditSpecificationRequest;
  cpuOptions?: CpuOptionsRequest;
  capacityReservationSpecification?: CapacityReservationSpecification;
  hibernationOptions?: HibernationOptionsRequest;
  /** The license configurations. */
  licenseSpecifications?: LicenseConfigurationRequest[];
  metadataOptions?: InstanceMetadataOptionsRequest;
  enclaveOptions?: EnclaveOptionsRequest;
  privateDnsNameOptions?: PrivateDnsNameOptionsRequest;
  maintenanceOptions?: InstanceMaintenanceOptionsRequest;
  /**
   * Indicates whether an instance is enabled for stop protection. For more information, see Enable
   * stop protection for your EC2 instances.
   */
  disableApiStop?: boolean;
  /**
   * If you’re launching an instance into a dual-stack or IPv6-only subnet, you can enable assigning
   * a primary IPv6 address. A primary IPv6 address is an IPv6 GUA address associated with an ENI
   * that you have enabled to use a primary IPv6 address. Use this option if an instance relies on
   * its IPv6 address not changing. When you launch the instance, Amazon Web Services will
   * automatically assign an IPv6 address associated with the ENI attached to your instance to be
   * the primary IPv6 address. Once you enable an IPv6 GUA address to be a primary IPv6, you cannot
   * disable it. When you enable an IPv6 GUA add
   */
  enablePrimaryIpv6?: boolean;
  networkPerformanceOptions?: InstanceNetworkPerformanceOptionsRequest;
  operator?: OperatorRequest;
  /** The secondary interfaces to associate with the instance. */
  secondaryInterfaces?: InstanceSecondaryInterfaceSpecificationRequest[];
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Indicates whether termination protection is enabled for the instance. The default is false,
   * which means that you can terminate the instance using the Amazon EC2 console, command line
   * tools, or API. You can enable termination protection when you launch an instance, while the
   * instance is running, or while the instance is stopped.
   */
  disableApiTermination?: boolean;
  /**
   * Indicates whether an instance stops or terminates when you initiate shutdown from the instance
   * (using the operating system command for system shutdown). Default: stop
   */
  instanceInitiatedShutdownBehavior?: InstanceInitiatedShutdownBehaviorVariantTfjxcl;
  /**
   * The primary IPv4 address. You must specify a value from the IPv4 address range of the subnet.
   * Only one private IP address can be designated as primary. You can't specify this option if
   * you've specified the option to designate a private IP address as the primary IP address in a
   * network interface specification. You cannot specify this option if you're launching more than
   * one instance in the request. You cannot specify this option and the network interfaces option
   * in the same request.
   */
  privateIpAddress?: string;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you
   * do not specify a client token, a randomly generated token is used for the request to ensure
   * idempotency. For more information, see Ensuring idempotency in Amazon EC2 API requests.
   * Constraints: Maximum 64 ASCII characters
   */
  clientToken?: string;
  /** Reserved. */
  additionalInfo?: string;
  /** The network interfaces to associate with the instance. */
  networkInterfaces?: InstanceNetworkInterfaceSpecification[];
  iamInstanceProfile?: IamInstanceProfileSpecification;
  /**
   * Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides
   * dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal
   * Amazon EBS I/O performance. This optimization isn't available with all instance types.
   * Additional usage charges apply when using an EBS-optimized instance. Default: false
   */
  ebsOptimized?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRunInstancesRequestSchema: Schema<ActionRunInstancesRequest> =
  s.object<ActionRunInstancesRequest>(
    {
      action: s.defaulted(s.literal("RunInstances"), "RunInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
      imageId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantXzsykrSchema)),
      ipv6AddressCount: s.optional(s.int()),
      ipv6Addresses: s.optional(s.array(s.lazy(() => instanceIpv6AddressSchema))),
      kernelId: s.optional(s.string()),
      keyName: s.optional(s.string()),
      maxCount: s.int(),
      minCount: s.int(),
      monitoring: s.optional(s.lazy(() => runInstancesMonitoringEnabledSchema)),
      placement: s.optional(s.lazy(() => placementSchema)),
      ramdiskId: s.optional(s.string()),
      securityGroupIds: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
      subnetId: s.optional(s.string()),
      userData: s.optional(s.string()),
      elasticGpuSpecification: s.optional(s.array(s.lazy(() => elasticGpuSpecificationSchema))),
      elasticInferenceAccelerators: s.optional(s.array(s.lazy(() => elasticInferenceAcceleratorSchema))),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
      instanceMarketOptions: s.optional(s.lazy(() => instanceMarketOptionsRequestSchema)),
      creditSpecification: s.optional(s.lazy(() => creditSpecificationRequestSchema)),
      cpuOptions: s.optional(s.lazy(() => cpuOptionsRequestSchema)),
      capacityReservationSpecification: s.optional(s.lazy(() => capacityReservationSpecificationSchema)),
      hibernationOptions: s.optional(s.lazy(() => hibernationOptionsRequestSchema)),
      licenseSpecifications: s.optional(s.array(s.lazy(() => licenseConfigurationRequestSchema))),
      metadataOptions: s.optional(s.lazy(() => instanceMetadataOptionsRequestSchema)),
      enclaveOptions: s.optional(s.lazy(() => enclaveOptionsRequestSchema)),
      privateDnsNameOptions: s.optional(s.lazy(() => privateDnsNameOptionsRequestSchema)),
      maintenanceOptions: s.optional(s.lazy(() => instanceMaintenanceOptionsRequestSchema)),
      disableApiStop: s.optional(s.boolean()),
      enablePrimaryIpv6: s.optional(s.boolean()),
      networkPerformanceOptions: s.optional(s.lazy(() => instanceNetworkPerformanceOptionsRequestSchema)),
      operator: s.optional(s.lazy(() => operatorRequestSchema)),
      secondaryInterfaces: s.optional(
        s.array(s.lazy(() => instanceSecondaryInterfaceSpecificationRequestSchema)),
      ),
      dryRun: s.optional(s.boolean()),
      disableApiTermination: s.optional(s.boolean()),
      instanceInitiatedShutdownBehavior: s.optional(
        s.lazy(() => instanceInitiatedShutdownBehaviorVariantTfjxclSchema),
      ),
      privateIpAddress: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      additionalInfo: s.optional(s.string()),
      networkInterfaces: s.optional(s.array(s.lazy(() => instanceNetworkInterfaceSpecificationSchema))),
      iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSpecificationSchema)),
      ebsOptimized: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        blockDeviceMappings: "BlockDeviceMappings",
        imageId: "ImageId",
        instanceType: "InstanceType",
        ipv6AddressCount: "Ipv6AddressCount",
        ipv6Addresses: "Ipv6Addresses",
        kernelId: "KernelId",
        keyName: "KeyName",
        maxCount: "MaxCount",
        minCount: "MinCount",
        monitoring: "Monitoring",
        placement: "Placement",
        ramdiskId: "RamdiskId",
        securityGroupIds: "SecurityGroupIds",
        securityGroups: "SecurityGroups",
        subnetId: "SubnetId",
        userData: "UserData",
        elasticGpuSpecification: "ElasticGpuSpecification",
        elasticInferenceAccelerators: "ElasticInferenceAccelerators",
        tagSpecifications: "TagSpecifications",
        launchTemplate: "LaunchTemplate",
        instanceMarketOptions: "InstanceMarketOptions",
        creditSpecification: "CreditSpecification",
        cpuOptions: "CpuOptions",
        capacityReservationSpecification: "CapacityReservationSpecification",
        hibernationOptions: "HibernationOptions",
        licenseSpecifications: "LicenseSpecifications",
        metadataOptions: "MetadataOptions",
        enclaveOptions: "EnclaveOptions",
        privateDnsNameOptions: "PrivateDnsNameOptions",
        maintenanceOptions: "MaintenanceOptions",
        disableApiStop: "DisableApiStop",
        enablePrimaryIpv6: "EnablePrimaryIpv6",
        networkPerformanceOptions: "NetworkPerformanceOptions",
        operator: "Operator",
        secondaryInterfaces: "SecondaryInterfaces",
        dryRun: "DryRun",
        disableApiTermination: "DisableApiTermination",
        instanceInitiatedShutdownBehavior: "InstanceInitiatedShutdownBehavior",
        privateIpAddress: "PrivateIpAddress",
        clientToken: "ClientToken",
        additionalInfo: "AdditionalInfo",
        networkInterfaces: "NetworkInterfaces",
        iamInstanceProfile: "IamInstanceProfile",
        ebsOptimized: "EbsOptimized",
      },
    },
    { additionalProperties: s.json() },
  );
