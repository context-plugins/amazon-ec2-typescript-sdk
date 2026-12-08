import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { architectureSchema, type Architecture } from "./architecture.js";
import {
  bootModeAmazonElasticComputeCloudInstancesApiSchema,
  type BootModeAmazonElasticComputeCloudInstancesApi,
} from "./boot-mode-amazon-elastic-compute-cloud-instances-api.js";
import {
  capacityReservationSpecificationResponseSchema,
  type CapacityReservationSpecificationResponse,
} from "./capacity-reservation-specification-response.js";
import { cpuOptionsSchema, type CpuOptions } from "./cpu-options.js";
import { currentInstanceBootModeSchema, type CurrentInstanceBootMode } from "./current-instance-boot-mode.js";
import { elasticGpuAssociationSchema, type ElasticGpuAssociation } from "./elastic-gpu-association.js";
import {
  elasticInferenceAcceleratorAssociationSchema,
  type ElasticInferenceAcceleratorAssociation,
} from "./elastic-inference-accelerator-association.js";
import { enclaveOptionsSchema, type EnclaveOptions } from "./enclave-options.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import { hibernationOptionsSchema, type HibernationOptions } from "./hibernation-options.js";
import {
  hypervisorAmazonElasticComputeCloudInstancesApiSchema,
  type HypervisorAmazonElasticComputeCloudInstancesApi,
} from "./hypervisor-amazon-elastic-compute-cloud-instances-api.js";
import { iamInstanceProfileSchema, type IamInstanceProfile } from "./iam-instance-profile.js";
import {
  instanceBlockDeviceMappingSchema,
  type InstanceBlockDeviceMapping,
} from "./instance-block-device-mapping.js";
import { instanceLifecycleSchema, type InstanceLifecycle } from "./instance-lifecycle.js";
import {
  instanceMaintenanceOptionsSchema,
  type InstanceMaintenanceOptions,
} from "./instance-maintenance-options.js";
import {
  instanceMetadataOptionsResponseSchema,
  type InstanceMetadataOptionsResponse,
} from "./instance-metadata-options-response.js";
import {
  instanceNetworkInterfaceSchema,
  type InstanceNetworkInterface,
} from "./instance-network-interface.js";
import {
  instanceNetworkPerformanceOptionsSchema,
  type InstanceNetworkPerformanceOptions,
} from "./instance-network-performance-options.js";
import {
  instanceSecondaryInterfaceSchema,
  type InstanceSecondaryInterface,
} from "./instance-secondary-interface.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";
import { licenseConfigurationSchema, type LicenseConfiguration } from "./license-configuration.js";
import { monitoringSchema, type Monitoring } from "./monitoring.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import { placementSchema, type Placement } from "./placement.js";
import { platformInstanceSchema, type PlatformInstance } from "./platform-instance.js";
import {
  privateDnsNameOptionsResponseSchema,
  type PrivateDnsNameOptionsResponse,
} from "./private-dns-name-options-response.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";
import {
  rootDeviceTypeAmazonElasticComputeCloudInstancesApiSchema,
  type RootDeviceTypeAmazonElasticComputeCloudInstancesApi,
} from "./root-device-type-amazon-elastic-compute-cloud-instances-api.js";
import { stateReasonSchema, type StateReason } from "./state-reason.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  virtualizationTypeAmazonElasticComputeCloudInstancesApiSchema,
  type VirtualizationTypeAmazonElasticComputeCloudInstancesApi,
} from "./virtualization-type-amazon-elastic-compute-cloud-instances-api.js";

export type Instance = {
  /** The architecture of the image. */
  architecture?: Architecture;
  /** Any block device mapping entries for the instance. */
  blockDeviceMappings?: InstanceBlockDeviceMapping[];
  /** The idempotency token you provided when you launched the instance, if applicable. */
  clientToken?: string;
  /**
   * Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides
   * dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O
   * performance. This optimization isn't available with all instance types. Additional usage
   * charges apply when using an EBS Optimized instance.
   */
  ebsOptimized?: boolean;
  /** Specifies whether enhanced networking with ENA is enabled. */
  enaSupport?: boolean;
  /**
   * The hypervisor type of the instance. The value xen is used for both Xen and Nitro hypervisors.
   */
  hypervisor?: HypervisorAmazonElasticComputeCloudInstancesApi;
  iamInstanceProfile?: IamInstanceProfile;
  /** Indicates whether this is a Spot Instance or a Scheduled Instance. */
  instanceLifecycle?: InstanceLifecycle;
  /** Deprecated. Amazon Elastic Graphics reached end of life on January 8, 2024. */
  elasticGpuAssociations?: ElasticGpuAssociation[];
  /** Deprecated Amazon Elastic Inference is no longer available. */
  elasticInferenceAcceleratorAssociations?: ElasticInferenceAcceleratorAssociation[];
  /** The network interfaces for the instance. */
  networkInterfaces?: InstanceNetworkInterface[];
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /** The device name of the root device volume (for example, /dev/sda1). */
  rootDeviceName?: string;
  /**
   * The root device type used by the AMI. The AMI can use an EBS volume or an instance store
   * volume.
   */
  rootDeviceType?: RootDeviceTypeAmazonElasticComputeCloudInstancesApi;
  /** The security groups for the instance. */
  securityGroups?: GroupIdentifier[];
  /** Indicates whether source/destination checking is enabled. */
  sourceDestCheck?: boolean;
  /** If the request is a Spot Instance request, the ID of the request. */
  spotInstanceRequestId?: string;
  /**
   * Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is
   * enabled.
   */
  sriovNetSupport?: string;
  stateReason?: StateReason;
  /** Any tags assigned to the instance. */
  tags?: Tag[];
  /** The virtualization type of the instance. */
  virtualizationType?: VirtualizationTypeAmazonElasticComputeCloudInstancesApi;
  cpuOptions?: CpuOptions;
  /**
   * The ID of the Capacity Block. For P5 instances, a Capacity Block ID refers to a group of
   * instances. For Trn2u instances, a capacity block ID refers to an EC2 UltraServer.
   */
  capacityBlockId?: string;
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  capacityReservationSpecification?: CapacityReservationSpecificationResponse;
  hibernationOptions?: HibernationOptions;
  /** The license configurations for the instance. */
  licenses?: LicenseConfiguration[];
  metadataOptions?: InstanceMetadataOptionsResponse;
  enclaveOptions?: EnclaveOptions;
  /**
   * The boot mode that was specified by the AMI. If the value is uefi-preferred, the AMI supports
   * both UEFI and Legacy BIOS. The currentInstanceBootMode parameter is the boot mode that is used
   * to boot the instance at launch or start. The operating system contained in the AMI must be
   * configured to support the specified boot mode. For more information, see Boot modes in the
   * Amazon EC2 User Guide.
   */
  bootMode?: BootModeAmazonElasticComputeCloudInstancesApi;
  /**
   * The platform details value for the instance. For more information, see AMI billing information
   * fields in the Amazon EC2 User Guide.
   */
  platformDetails?: string;
  /**
   * The usage operation value for the instance. For more information, see AMI billing information
   * fields in the Amazon EC2 User Guide.
   */
  usageOperation?: string;
  /** The time that the usage operation was last updated. */
  usageOperationUpdateTime?: Date;
  privateDnsNameOptions?: PrivateDnsNameOptionsResponse;
  /** The IPv6 address assigned to the instance. */
  ipv6Address?: string;
  /**
   * If the instance is configured for NitroTPM support, the value is v2.0. For more information,
   * see NitroTPM in the Amazon EC2 User Guide.
   */
  tpmSupport?: string;
  maintenanceOptions?: InstanceMaintenanceOptions;
  /**
   * The boot mode that is used to boot the instance at launch or start. For more information, see
   * Boot modes in the Amazon EC2 User Guide.
   */
  currentInstanceBootMode?: CurrentInstanceBootMode;
  networkPerformanceOptions?: InstanceNetworkPerformanceOptions;
  operator?: OperatorResponse;
  /** The secondary interfaces for the instance. */
  secondaryInterfaces?: InstanceSecondaryInterface[];
  /** The ID of the instance. */
  instanceId?: string;
  /** The ID of the AMI used to launch the instance. */
  imageId?: string;
  state?: InstanceState;
  /**
   * [IPv4 only] The private DNS hostname name assigned to the instance. This DNS hostname can only
   * be used inside the Amazon EC2 network. This name is not available until the instance enters the
   * running state. The Amazon-provided DNS server resolves Amazon-provided private DNS hostnames if
   * you've enabled DNS resolution and DNS hostnames in your VPC. If you are not using the
   * Amazon-provided DNS server in your VPC, your custom domain name servers must resolve the
   * hostname as appropriate.
   */
  privateDnsName?: string;
  /**
   * The public DNS name assigned to the instance. This name is not available until the instance
   * enters the running state. This name is only available if you've enabled DNS hostnames for your
   * VPC. The format of this name depends on the public hostname type.
   */
  publicDnsName?: string;
  /** The reason for the most recent state transition. This might be an empty string. */
  stateTransitionReason?: string;
  /** The name of the key pair, if this instance was launched with an associated key pair. */
  keyName?: string;
  /** The AMI launch index, which can be used to find this instance in the launch group. */
  amiLaunchIndex?: number;
  /** The product codes attached to this instance, if applicable. */
  productCodes?: ProductCode[];
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /**
   * The time that the instance was last launched. To determine the time that instance was first
   * launched, see the attachment time for the primary network interface.
   */
  launchTime?: Date;
  placement?: Placement;
  /** The kernel associated with this instance, if applicable. */
  kernelId?: string;
  /** The RAM disk associated with this instance, if applicable. */
  ramdiskId?: string;
  /** The platform. This value is windows for Windows instances; otherwise, it is empty. */
  platform?: PlatformInstance;
  monitoring?: Monitoring;
  /** The ID of the subnet in which the instance is running. */
  subnetId?: string;
  /** The ID of the VPC in which the instance is running. */
  vpcId?: string;
  /** The private IPv4 address assigned to the instance. */
  privateIpAddress?: string;
  /**
   * The public IPv4 address, or the Carrier IP address assigned to the instance, if applicable. A
   * Carrier IP address only applies to an instance launched in a subnet associated with a
   * Wavelength Zone.
   */
  publicIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    architecture: s.optional(s.lazy(() => architectureSchema)),
    blockDeviceMappings: s.optional(s.array(s.lazy(() => instanceBlockDeviceMappingSchema))),
    clientToken: s.optional(s.string()),
    ebsOptimized: s.optional(s.boolean()),
    enaSupport: s.optional(s.boolean()),
    hypervisor: s.optional(s.lazy(() => hypervisorAmazonElasticComputeCloudInstancesApiSchema)),
    iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSchema)),
    instanceLifecycle: s.optional(s.lazy(() => instanceLifecycleSchema)),
    elasticGpuAssociations: s.optional(s.array(s.lazy(() => elasticGpuAssociationSchema))),
    elasticInferenceAcceleratorAssociations: s.optional(
      s.array(s.lazy(() => elasticInferenceAcceleratorAssociationSchema)),
    ),
    networkInterfaces: s.optional(s.array(s.lazy(() => instanceNetworkInterfaceSchema))),
    outpostArn: s.optional(s.string()),
    rootDeviceName: s.optional(s.string()),
    rootDeviceType: s.optional(s.lazy(() => rootDeviceTypeAmazonElasticComputeCloudInstancesApiSchema)),
    securityGroups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
    sourceDestCheck: s.optional(s.boolean()),
    spotInstanceRequestId: s.optional(s.string()),
    sriovNetSupport: s.optional(s.string()),
    stateReason: s.optional(s.lazy(() => stateReasonSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    virtualizationType: s.optional(
      s.lazy(() => virtualizationTypeAmazonElasticComputeCloudInstancesApiSchema),
    ),
    cpuOptions: s.optional(s.lazy(() => cpuOptionsSchema)),
    capacityBlockId: s.optional(s.string()),
    capacityReservationId: s.optional(s.string()),
    capacityReservationSpecification: s.optional(
      s.lazy(() => capacityReservationSpecificationResponseSchema),
    ),
    hibernationOptions: s.optional(s.lazy(() => hibernationOptionsSchema)),
    licenses: s.optional(s.array(s.lazy(() => licenseConfigurationSchema))),
    metadataOptions: s.optional(s.lazy(() => instanceMetadataOptionsResponseSchema)),
    enclaveOptions: s.optional(s.lazy(() => enclaveOptionsSchema)),
    bootMode: s.optional(s.lazy(() => bootModeAmazonElasticComputeCloudInstancesApiSchema)),
    platformDetails: s.optional(s.string()),
    usageOperation: s.optional(s.string()),
    usageOperationUpdateTime: s.optional(s.dateTime()),
    privateDnsNameOptions: s.optional(s.lazy(() => privateDnsNameOptionsResponseSchema)),
    ipv6Address: s.optional(s.string()),
    tpmSupport: s.optional(s.string()),
    maintenanceOptions: s.optional(s.lazy(() => instanceMaintenanceOptionsSchema)),
    currentInstanceBootMode: s.optional(s.lazy(() => currentInstanceBootModeSchema)),
    networkPerformanceOptions: s.optional(s.lazy(() => instanceNetworkPerformanceOptionsSchema)),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    secondaryInterfaces: s.optional(s.array(s.lazy(() => instanceSecondaryInterfaceSchema))),
    instanceId: s.optional(s.string()),
    imageId: s.optional(s.string()),
    state: s.optional(s.lazy(() => instanceStateSchema)),
    privateDnsName: s.optional(s.string()),
    publicDnsName: s.optional(s.string()),
    stateTransitionReason: s.optional(s.string()),
    keyName: s.optional(s.string()),
    amiLaunchIndex: s.optional(s.int()),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
    launchTime: s.optional(s.dateTime()),
    placement: s.optional(s.lazy(() => placementSchema)),
    kernelId: s.optional(s.string()),
    ramdiskId: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformInstanceSchema)),
    monitoring: s.optional(s.lazy(() => monitoringSchema)),
    subnetId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    privateIpAddress: s.optional(s.string()),
    publicIpAddress: s.optional(s.string()),
    _keysMap: {
      architecture: "Architecture",
      blockDeviceMappings: "BlockDeviceMappings",
      clientToken: "ClientToken",
      ebsOptimized: "EbsOptimized",
      enaSupport: "EnaSupport",
      hypervisor: "Hypervisor",
      iamInstanceProfile: "IamInstanceProfile",
      instanceLifecycle: "InstanceLifecycle",
      elasticGpuAssociations: "ElasticGpuAssociations",
      elasticInferenceAcceleratorAssociations: "ElasticInferenceAcceleratorAssociations",
      networkInterfaces: "NetworkInterfaces",
      outpostArn: "OutpostArn",
      rootDeviceName: "RootDeviceName",
      rootDeviceType: "RootDeviceType",
      securityGroups: "SecurityGroups",
      sourceDestCheck: "SourceDestCheck",
      spotInstanceRequestId: "SpotInstanceRequestId",
      sriovNetSupport: "SriovNetSupport",
      stateReason: "StateReason",
      tags: "Tags",
      virtualizationType: "VirtualizationType",
      cpuOptions: "CpuOptions",
      capacityBlockId: "CapacityBlockId",
      capacityReservationId: "CapacityReservationId",
      capacityReservationSpecification: "CapacityReservationSpecification",
      hibernationOptions: "HibernationOptions",
      licenses: "Licenses",
      metadataOptions: "MetadataOptions",
      enclaveOptions: "EnclaveOptions",
      bootMode: "BootMode",
      platformDetails: "PlatformDetails",
      usageOperation: "UsageOperation",
      usageOperationUpdateTime: "UsageOperationUpdateTime",
      privateDnsNameOptions: "PrivateDnsNameOptions",
      ipv6Address: "Ipv6Address",
      tpmSupport: "TpmSupport",
      maintenanceOptions: "MaintenanceOptions",
      currentInstanceBootMode: "CurrentInstanceBootMode",
      networkPerformanceOptions: "NetworkPerformanceOptions",
      operator: "Operator",
      secondaryInterfaces: "SecondaryInterfaces",
      instanceId: "InstanceId",
      imageId: "ImageId",
      state: "State",
      privateDnsName: "PrivateDnsName",
      publicDnsName: "PublicDnsName",
      stateTransitionReason: "StateTransitionReason",
      keyName: "KeyName",
      amiLaunchIndex: "AmiLaunchIndex",
      productCodes: "ProductCodes",
      instanceType: "InstanceType",
      launchTime: "LaunchTime",
      placement: "Placement",
      kernelId: "KernelId",
      ramdiskId: "RamdiskId",
      platform: "Platform",
      monitoring: "Monitoring",
      subnetId: "SubnetId",
      vpcId: "VpcId",
      privateIpAddress: "PrivateIpAddress",
      publicIpAddress: "PublicIpAddress",
    },
  },
  { additionalProperties: s.json() },
);
