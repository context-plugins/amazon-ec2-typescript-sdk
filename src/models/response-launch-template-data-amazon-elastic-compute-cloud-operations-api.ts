import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditSpecificationSchema, type CreditSpecification } from "./credit-specification.js";
import {
  elasticGpuSpecificationResponseSchema,
  type ElasticGpuSpecificationResponse,
} from "./elastic-gpu-specification-response.js";
import {
  instanceInitiatedShutdownBehaviorSchema,
  type InstanceInitiatedShutdownBehavior,
} from "./instance-initiated-shutdown-behavior.js";
import { instanceRequirementsSchema, type InstanceRequirements } from "./instance-requirements.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";
import {
  launchTemplateBlockDeviceMappingSchema,
  type LaunchTemplateBlockDeviceMapping,
} from "./launch-template-block-device-mapping.js";
import {
  launchTemplateCapacityReservationSpecificationResponseSchema,
  type LaunchTemplateCapacityReservationSpecificationResponse,
} from "./launch-template-capacity-reservation-specification-response.js";
import {
  launchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApiSchema,
  type LaunchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApi,
} from "./launch-template-cpu-options-amazon-elastic-compute-cloud-operations-api.js";
import {
  launchTemplateElasticInferenceAcceleratorResponseSchema,
  type LaunchTemplateElasticInferenceAcceleratorResponse,
} from "./launch-template-elastic-inference-accelerator-response.js";
import {
  launchTemplateEnclaveOptionsSchema,
  type LaunchTemplateEnclaveOptions,
} from "./launch-template-enclave-options.js";
import {
  launchTemplateHibernationOptionsSchema,
  type LaunchTemplateHibernationOptions,
} from "./launch-template-hibernation-options.js";
import {
  launchTemplateIamInstanceProfileSpecificationSchema,
  type LaunchTemplateIamInstanceProfileSpecification,
} from "./launch-template-iam-instance-profile-specification.js";
import {
  launchTemplateInstanceMaintenanceOptionsSchema,
  type LaunchTemplateInstanceMaintenanceOptions,
} from "./launch-template-instance-maintenance-options.js";
import {
  launchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApiSchema,
  type LaunchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApi,
} from "./launch-template-instance-market-options-amazon-elastic-compute-cloud-operations-api.js";
import {
  launchTemplateInstanceMetadataOptionsAmazonElasticComputeCloudOperationsApiSchema,
  type LaunchTemplateInstanceMetadataOptionsAmazonElasticComputeCloudOperationsApi,
} from "./launch-template-instance-metadata-options-amazon-elastic-compute-cloud-operations-api.js";
import {
  launchTemplateInstanceNetworkInterfaceSpecificationSchema,
  type LaunchTemplateInstanceNetworkInterfaceSpecification,
} from "./launch-template-instance-network-interface-specification.js";
import {
  launchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApiSchema,
  type LaunchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApi,
} from "./launch-template-instance-secondary-interface-specification-amazon-elastic-compute-cloud-operations-api.js";
import {
  launchTemplateLicenseConfigurationSchema,
  type LaunchTemplateLicenseConfiguration,
} from "./launch-template-license-configuration.js";
import {
  launchTemplateNetworkPerformanceOptionsSchema,
  type LaunchTemplateNetworkPerformanceOptions,
} from "./launch-template-network-performance-options.js";
import {
  launchTemplatePlacementAmazonElasticComputeCloudOperationsApiSchema,
  type LaunchTemplatePlacementAmazonElasticComputeCloudOperationsApi,
} from "./launch-template-placement-amazon-elastic-compute-cloud-operations-api.js";
import {
  launchTemplatePrivateDnsNameOptionsSchema,
  type LaunchTemplatePrivateDnsNameOptions,
} from "./launch-template-private-dns-name-options.js";
import {
  launchTemplateTagSpecificationSchema,
  type LaunchTemplateTagSpecification,
} from "./launch-template-tag-specification.js";
import {
  launchTemplatesMonitoringSchema,
  type LaunchTemplatesMonitoring,
} from "./launch-templates-monitoring.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";

export type ResponseLaunchTemplateDataAmazonElasticComputeCloudOperationsApi = {
  /** The ID of the kernel, if applicable. */
  kernelId?: string;
  /** Indicates whether the instance is optimized for Amazon EBS I/O. */
  ebsOptimized?: boolean;
  iamInstanceProfile?: LaunchTemplateIamInstanceProfileSpecification;
  /** The block device mappings. */
  blockDeviceMappings?: LaunchTemplateBlockDeviceMapping[];
  /** The network interfaces. */
  networkInterfaces?: LaunchTemplateInstanceNetworkInterfaceSpecification[];
  /**
   * The ID of the AMI or a Systems Manager parameter. The Systems Manager parameter will resolve to
   * the ID of the AMI at instance launch. The value depends on what you specified in the request.
   * The possible values are: If an AMI ID was specified in the request, then this is the AMI ID. If
   * a Systems Manager parameter was specified in the request, and ResolveAlias was configured as
   * true, then this is the AMI ID that the parameter is mapped to in the Parameter Store. If a
   * Systems Manager parameter was specified in the request, and ResolveAlias was configured as
   * false, then this is the parameter value
   */
  imageId?: string;
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /** The name of the key pair. */
  keyName?: string;
  monitoring?: LaunchTemplatesMonitoring;
  placement?: LaunchTemplatePlacementAmazonElasticComputeCloudOperationsApi;
  /** The ID of the RAM disk, if applicable. */
  ramDiskId?: string;
  /**
   * If set to true, indicates that the instance cannot be terminated using the Amazon EC2 console,
   * command line tool, or API.
   */
  disableApiTermination?: boolean;
  /**
   * Indicates whether an instance stops or terminates when you initiate shutdown from the instance
   * (using the operating system command for system shutdown).
   */
  instanceInitiatedShutdownBehavior?: InstanceInitiatedShutdownBehavior;
  /** The user data for the instance. */
  userData?: string;
  /** The tags that are applied to the resources that are created during instance launch. */
  tagSpecifications?: LaunchTemplateTagSpecification[];
  /** Deprecated. Amazon Elastic Graphics reached end of life on January 8, 2024. */
  elasticGpuSpecifications?: ElasticGpuSpecificationResponse[];
  /**
   * Amazon Elastic Inference is no longer available. An elastic inference accelerator to associate
   * with the instance. Elastic inference accelerators are a resource you can attach to your Amazon
   * EC2 instances to accelerate your Deep Learning (DL) inference workloads. You cannot specify
   * accelerators from different generations in the same request.
   */
  elasticInferenceAccelerators?: LaunchTemplateElasticInferenceAcceleratorResponse[];
  /** The security group IDs. */
  securityGroupIds?: string[];
  /** The security group names. */
  securityGroups?: string[];
  instanceMarketOptions?: LaunchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApi;
  creditSpecification?: CreditSpecification;
  cpuOptions?: LaunchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApi;
  capacityReservationSpecification?: LaunchTemplateCapacityReservationSpecificationResponse;
  /** The license configurations. */
  licenseSpecifications?: LaunchTemplateLicenseConfiguration[];
  hibernationOptions?: LaunchTemplateHibernationOptions;
  metadataOptions?: LaunchTemplateInstanceMetadataOptionsAmazonElasticComputeCloudOperationsApi;
  enclaveOptions?: LaunchTemplateEnclaveOptions;
  instanceRequirements?: InstanceRequirements;
  privateDnsNameOptions?: LaunchTemplatePrivateDnsNameOptions;
  maintenanceOptions?: LaunchTemplateInstanceMaintenanceOptions;
  /**
   * Indicates whether the instance is enabled for stop protection. For more information, see Enable
   * stop protection for your EC2 instances in the Amazon EC2 User Guide.
   */
  disableApiStop?: boolean;
  operator?: OperatorResponse;
  networkPerformanceOptions?: LaunchTemplateNetworkPerformanceOptions;
  /** The secondary interfaces associated with the launch template. */
  secondaryInterfaces?: LaunchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseLaunchTemplateDataAmazonElasticComputeCloudOperationsApiSchema: Schema<ResponseLaunchTemplateDataAmazonElasticComputeCloudOperationsApi> =
  s.object<ResponseLaunchTemplateDataAmazonElasticComputeCloudOperationsApi>(
    {
      kernelId: s.optional(s.string()),
      ebsOptimized: s.optional(s.boolean()),
      iamInstanceProfile: s.optional(s.lazy(() => launchTemplateIamInstanceProfileSpecificationSchema)),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => launchTemplateBlockDeviceMappingSchema))),
      networkInterfaces: s.optional(
        s.array(s.lazy(() => launchTemplateInstanceNetworkInterfaceSpecificationSchema)),
      ),
      imageId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
      keyName: s.optional(s.string()),
      monitoring: s.optional(s.lazy(() => launchTemplatesMonitoringSchema)),
      placement: s.optional(
        s.lazy(() => launchTemplatePlacementAmazonElasticComputeCloudOperationsApiSchema),
      ),
      ramDiskId: s.optional(s.string()),
      disableApiTermination: s.optional(s.boolean()),
      instanceInitiatedShutdownBehavior: s.optional(s.lazy(() => instanceInitiatedShutdownBehaviorSchema)),
      userData: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => launchTemplateTagSpecificationSchema))),
      elasticGpuSpecifications: s.optional(s.array(s.lazy(() => elasticGpuSpecificationResponseSchema))),
      elasticInferenceAccelerators: s.optional(
        s.array(s.lazy(() => launchTemplateElasticInferenceAcceleratorResponseSchema)),
      ),
      securityGroupIds: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
      instanceMarketOptions: s.optional(
        s.lazy(() => launchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApiSchema),
      ),
      creditSpecification: s.optional(s.lazy(() => creditSpecificationSchema)),
      cpuOptions: s.optional(
        s.lazy(() => launchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApiSchema),
      ),
      capacityReservationSpecification: s.optional(
        s.lazy(() => launchTemplateCapacityReservationSpecificationResponseSchema),
      ),
      licenseSpecifications: s.optional(s.array(s.lazy(() => launchTemplateLicenseConfigurationSchema))),
      hibernationOptions: s.optional(s.lazy(() => launchTemplateHibernationOptionsSchema)),
      metadataOptions: s.optional(
        s.lazy(() => launchTemplateInstanceMetadataOptionsAmazonElasticComputeCloudOperationsApiSchema),
      ),
      enclaveOptions: s.optional(s.lazy(() => launchTemplateEnclaveOptionsSchema)),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsSchema)),
      privateDnsNameOptions: s.optional(s.lazy(() => launchTemplatePrivateDnsNameOptionsSchema)),
      maintenanceOptions: s.optional(s.lazy(() => launchTemplateInstanceMaintenanceOptionsSchema)),
      disableApiStop: s.optional(s.boolean()),
      operator: s.optional(s.lazy(() => operatorResponseSchema)),
      networkPerformanceOptions: s.optional(s.lazy(() => launchTemplateNetworkPerformanceOptionsSchema)),
      secondaryInterfaces: s.optional(
        s.array(
          s.lazy(() =>
            launchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApiSchema,
          ),
        ),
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
