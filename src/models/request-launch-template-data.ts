import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  creditSpecificationRequestSchema,
  type CreditSpecificationRequest,
} from "./credit-specification-request.js";
import { elasticGpuSpecificationSchema, type ElasticGpuSpecification } from "./elastic-gpu-specification.js";
import {
  instanceInitiatedShutdownBehaviorVariantTfjxclSchema,
  type InstanceInitiatedShutdownBehaviorVariantTfjxcl,
} from "./instance-initiated-shutdown-behavior-variant-tfjxcl.js";
import {
  instanceRequirementsRequestSchema,
  type InstanceRequirementsRequest,
} from "./instance-requirements-request.js";
import {
  instanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type InstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./instance-type-amazon-elastic-compute-cloud-launch-template-version-api.js";
import {
  launchTemplateBlockDeviceMappingRequestSchema,
  type LaunchTemplateBlockDeviceMappingRequest,
} from "./launch-template-block-device-mapping-request.js";
import {
  launchTemplateCapacityReservationSpecificationRequestSchema,
  type LaunchTemplateCapacityReservationSpecificationRequest,
} from "./launch-template-capacity-reservation-specification-request.js";
import {
  launchTemplateCpuOptionsRequestSchema,
  type LaunchTemplateCpuOptionsRequest,
} from "./launch-template-cpu-options-request.js";
import {
  launchTemplateElasticInferenceAcceleratorSchema,
  type LaunchTemplateElasticInferenceAccelerator,
} from "./launch-template-elastic-inference-accelerator.js";
import {
  launchTemplateEnclaveOptionsRequestSchema,
  type LaunchTemplateEnclaveOptionsRequest,
} from "./launch-template-enclave-options-request.js";
import {
  launchTemplateHibernationOptionsRequestSchema,
  type LaunchTemplateHibernationOptionsRequest,
} from "./launch-template-hibernation-options-request.js";
import {
  launchTemplateIamInstanceProfileSpecificationRequestSchema,
  type LaunchTemplateIamInstanceProfileSpecificationRequest,
} from "./launch-template-iam-instance-profile-specification-request.js";
import {
  launchTemplateInstanceMaintenanceOptionsRequestSchema,
  type LaunchTemplateInstanceMaintenanceOptionsRequest,
} from "./launch-template-instance-maintenance-options-request.js";
import {
  launchTemplateInstanceMarketOptionsRequestSchema,
  type LaunchTemplateInstanceMarketOptionsRequest,
} from "./launch-template-instance-market-options-request.js";
import {
  launchTemplateInstanceMetadataOptionsRequestSchema,
  type LaunchTemplateInstanceMetadataOptionsRequest,
} from "./launch-template-instance-metadata-options-request.js";
import {
  launchTemplateInstanceNetworkInterfaceSpecificationRequestSchema,
  type LaunchTemplateInstanceNetworkInterfaceSpecificationRequest,
} from "./launch-template-instance-network-interface-specification-request.js";
import {
  launchTemplateInstanceSecondaryInterfaceSpecificationRequestSchema,
  type LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest,
} from "./launch-template-instance-secondary-interface-specification-request.js";
import {
  launchTemplateLicenseConfigurationRequestSchema,
  type LaunchTemplateLicenseConfigurationRequest,
} from "./launch-template-license-configuration-request.js";
import {
  launchTemplateNetworkPerformanceOptionsRequestSchema,
  type LaunchTemplateNetworkPerformanceOptionsRequest,
} from "./launch-template-network-performance-options-request.js";
import {
  launchTemplatePlacementRequestSchema,
  type LaunchTemplatePlacementRequest,
} from "./launch-template-placement-request.js";
import {
  launchTemplatePrivateDnsNameOptionsRequestSchema,
  type LaunchTemplatePrivateDnsNameOptionsRequest,
} from "./launch-template-private-dns-name-options-request.js";
import {
  launchTemplateTagSpecificationRequestSchema,
  type LaunchTemplateTagSpecificationRequest,
} from "./launch-template-tag-specification-request.js";
import {
  launchTemplatesMonitoringRequestSchema,
  type LaunchTemplatesMonitoringRequest,
} from "./launch-templates-monitoring-request.js";
import { operatorRequestSchema, type OperatorRequest } from "./operator-request.js";

export type RequestLaunchTemplateData = {
  /**
   * The ID of the kernel. We recommend that you use PV-GRUB instead of kernels and RAM disks. For
   * more information, see User provided kernels in the Amazon Linux 2 User Guide.
   */
  kernelId?: string;
  /**
   * Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides
   * dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal
   * Amazon EBS I/O performance. This optimization isn't available with all instance types.
   * Additional usage charges apply when using an EBS-optimized instance.
   */
  ebsOptimized?: boolean;
  iamInstanceProfile?: LaunchTemplateIamInstanceProfileSpecificationRequest;
  /** The block device mapping. */
  blockDeviceMappings?: LaunchTemplateBlockDeviceMappingRequest[];
  /** The network interfaces for the instance. */
  networkInterfaces?: LaunchTemplateInstanceNetworkInterfaceSpecificationRequest[];
  /**
   * The ID of the AMI in the format ami-0ac394d6a3example. Alternatively, you can specify a Systems
   * Manager parameter, using one of the following formats. The Systems Manager parameter will
   * resolve to an AMI ID on launch. To reference a public parameter: resolve:ssm:public-parameter
   * To reference a parameter stored in the same account: resolve:ssm:parameter-name
   * resolve:ssm:parameter-name:version-number resolve:ssm:parameter-name:label To reference a
   * parameter shared from another Amazon Web Services account: resolve:ssm:parameter-ARN
   * resolve:ssm:parameter-ARN:version-number resolve:ssm:parameter-AR
   */
  imageId?: string;
  /**
   * The instance type. For more information, see Amazon EC2 instance types in the Amazon EC2 User
   * Guide. If you specify InstanceType, you can't specify InstanceRequirements.
   */
  instanceType?: InstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /**
   * The name of the key pair. You can create a key pair using CreateKeyPair or ImportKeyPair. If
   * you do not specify a key pair, you can't connect to the instance unless you choose an AMI that
   * is configured to allow users another way to log in.
   */
  keyName?: string;
  monitoring?: LaunchTemplatesMonitoringRequest;
  placement?: LaunchTemplatePlacementRequest;
  /**
   * The ID of the RAM disk. We recommend that you use PV-GRUB instead of kernels and RAM disks. For
   * more information, see User provided kernels in the Amazon EC2 User Guide.
   */
  ramDiskId?: string;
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
   * The user data to make available to the instance. You must provide base64-encoded text. User
   * data is limited to 16 KB. For more information, see Run commands when you launch an EC2
   * instance with user data input in the Amazon EC2 User Guide. If you are creating the launch
   * template for use with Batch, the user data must be provided in the MIME multi-part archive
   * format. For more information, see Amazon EC2 user data in launch templates in the Batch User
   * Guide.
   */
  userData?: string;
  /**
   * The tags to apply to the resources that are created during instance launch. These tags are not
   * applied to the launch template.
   */
  tagSpecifications?: LaunchTemplateTagSpecificationRequest[];
  /** Deprecated. Amazon Elastic Graphics reached end of life on January 8, 2024. */
  elasticGpuSpecifications?: ElasticGpuSpecification[];
  /**
   * Amazon Elastic Inference is no longer available. An elastic inference accelerator to associate
   * with the instance. Elastic inference accelerators are a resource you can attach to your Amazon
   * EC2 instances to accelerate your Deep Learning (DL) inference workloads. You cannot specify
   * accelerators from different generations in the same request.
   */
  elasticInferenceAccelerators?: LaunchTemplateElasticInferenceAccelerator[];
  /**
   * The IDs of the security groups. If you specify a network interface, you must specify any
   * security groups as part of the network interface instead of using this parameter.
   */
  securityGroupIds?: string[];
  /**
   * The names of the security groups. For a nondefault VPC, you must use security group IDs
   * instead. If you specify a network interface, you must specify any security groups as part of
   * the network interface instead of using this parameter.
   */
  securityGroups?: string[];
  instanceMarketOptions?: LaunchTemplateInstanceMarketOptionsRequest;
  creditSpecification?: CreditSpecificationRequest;
  cpuOptions?: LaunchTemplateCpuOptionsRequest;
  capacityReservationSpecification?: LaunchTemplateCapacityReservationSpecificationRequest;
  /** The license configurations. */
  licenseSpecifications?: LaunchTemplateLicenseConfigurationRequest[];
  hibernationOptions?: LaunchTemplateHibernationOptionsRequest;
  metadataOptions?: LaunchTemplateInstanceMetadataOptionsRequest;
  enclaveOptions?: LaunchTemplateEnclaveOptionsRequest;
  instanceRequirements?: InstanceRequirementsRequest;
  privateDnsNameOptions?: LaunchTemplatePrivateDnsNameOptionsRequest;
  maintenanceOptions?: LaunchTemplateInstanceMaintenanceOptionsRequest;
  /**
   * Indicates whether to enable the instance for stop protection. For more information, see Enable
   * stop protection for your EC2 instances in the Amazon EC2 User Guide.
   */
  disableApiStop?: boolean;
  operator?: OperatorRequest;
  networkPerformanceOptions?: LaunchTemplateNetworkPerformanceOptionsRequest;
  /** The secondary interfaces to associate with instances launched from the template. */
  secondaryInterfaces?: LaunchTemplateInstanceSecondaryInterfaceSpecificationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestLaunchTemplateDataSchema: Schema<RequestLaunchTemplateData> =
  s.object<RequestLaunchTemplateData>(
    {
      kernelId: s.optional(s.string()),
      ebsOptimized: s.optional(s.boolean()),
      iamInstanceProfile: s.optional(
        s.lazy(() => launchTemplateIamInstanceProfileSpecificationRequestSchema),
      ),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => launchTemplateBlockDeviceMappingRequestSchema))),
      networkInterfaces: s.optional(
        s.array(s.lazy(() => launchTemplateInstanceNetworkInterfaceSpecificationRequestSchema)),
      ),
      imageId: s.optional(s.string()),
      instanceType: s.optional(
        s.lazy(() => instanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      keyName: s.optional(s.string()),
      monitoring: s.optional(s.lazy(() => launchTemplatesMonitoringRequestSchema)),
      placement: s.optional(s.lazy(() => launchTemplatePlacementRequestSchema)),
      ramDiskId: s.optional(s.string()),
      disableApiTermination: s.optional(s.boolean()),
      instanceInitiatedShutdownBehavior: s.optional(
        s.lazy(() => instanceInitiatedShutdownBehaviorVariantTfjxclSchema),
      ),
      userData: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => launchTemplateTagSpecificationRequestSchema))),
      elasticGpuSpecifications: s.optional(s.array(s.lazy(() => elasticGpuSpecificationSchema))),
      elasticInferenceAccelerators: s.optional(
        s.array(s.lazy(() => launchTemplateElasticInferenceAcceleratorSchema)),
      ),
      securityGroupIds: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
      instanceMarketOptions: s.optional(s.lazy(() => launchTemplateInstanceMarketOptionsRequestSchema)),
      creditSpecification: s.optional(s.lazy(() => creditSpecificationRequestSchema)),
      cpuOptions: s.optional(s.lazy(() => launchTemplateCpuOptionsRequestSchema)),
      capacityReservationSpecification: s.optional(
        s.lazy(() => launchTemplateCapacityReservationSpecificationRequestSchema),
      ),
      licenseSpecifications: s.optional(
        s.array(s.lazy(() => launchTemplateLicenseConfigurationRequestSchema)),
      ),
      hibernationOptions: s.optional(s.lazy(() => launchTemplateHibernationOptionsRequestSchema)),
      metadataOptions: s.optional(s.lazy(() => launchTemplateInstanceMetadataOptionsRequestSchema)),
      enclaveOptions: s.optional(s.lazy(() => launchTemplateEnclaveOptionsRequestSchema)),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
      privateDnsNameOptions: s.optional(s.lazy(() => launchTemplatePrivateDnsNameOptionsRequestSchema)),
      maintenanceOptions: s.optional(s.lazy(() => launchTemplateInstanceMaintenanceOptionsRequestSchema)),
      disableApiStop: s.optional(s.boolean()),
      operator: s.optional(s.lazy(() => operatorRequestSchema)),
      networkPerformanceOptions: s.optional(
        s.lazy(() => launchTemplateNetworkPerformanceOptionsRequestSchema),
      ),
      secondaryInterfaces: s.optional(
        s.array(s.lazy(() => launchTemplateInstanceSecondaryInterfaceSpecificationRequestSchema)),
      ),
      _keysMap: {
        kernelId: "KernelId",
        ebsOptimized: "EbsOptimized",
        iamInstanceProfile: "IamInstanceProfile",
        blockDeviceMappings: "BlockDeviceMappings",
        networkInterfaces: "NetworkInterfaces",
        imageId: "ImageId",
        instanceType: "InstanceType",
        keyName: "KeyName",
        monitoring: "Monitoring",
        placement: "Placement",
        ramDiskId: "RamDiskId",
        disableApiTermination: "DisableApiTermination",
        instanceInitiatedShutdownBehavior: "InstanceInitiatedShutdownBehavior",
        userData: "UserData",
        tagSpecifications: "TagSpecifications",
        elasticGpuSpecifications: "ElasticGpuSpecifications",
        elasticInferenceAccelerators: "ElasticInferenceAccelerators",
        securityGroupIds: "SecurityGroupIds",
        securityGroups: "SecurityGroups",
        instanceMarketOptions: "InstanceMarketOptions",
        creditSpecification: "CreditSpecification",
        cpuOptions: "CpuOptions",
        capacityReservationSpecification: "CapacityReservationSpecification",
        licenseSpecifications: "LicenseSpecifications",
        hibernationOptions: "HibernationOptions",
        metadataOptions: "MetadataOptions",
        enclaveOptions: "EnclaveOptions",
        instanceRequirements: "InstanceRequirements",
        privateDnsNameOptions: "PrivateDnsNameOptions",
        maintenanceOptions: "MaintenanceOptions",
        disableApiStop: "DisableApiStop",
        operator: "Operator",
        networkPerformanceOptions: "NetworkPerformanceOptions",
        secondaryInterfaces: "SecondaryInterfaces",
      },
    },
    { additionalProperties: s.json() },
  );
