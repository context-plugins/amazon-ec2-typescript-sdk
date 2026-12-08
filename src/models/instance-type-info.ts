import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsInfoSchema, type EbsInfo } from "./ebs-info.js";
import { fpgaInfoSchema, type FpgaInfo } from "./fpga-info.js";
import { gpuInfoSchema, type GpuInfo } from "./gpu-info.js";
import {
  hypervisorAmazonElasticComputeCloudOperationsApiSchema,
  type HypervisorAmazonElasticComputeCloudOperationsApi,
} from "./hypervisor-amazon-elastic-compute-cloud-operations-api.js";
import {
  inferenceAcceleratorInfoSchema,
  type InferenceAcceleratorInfo,
} from "./inference-accelerator-info.js";
import { instanceStorageInfoSchema, type InstanceStorageInfo } from "./instance-storage-info.js";
import {
  instanceTypeVariantZahtdqSchema,
  type InstanceTypeVariantZahtdq,
} from "./instance-type-variant-zahtdq.js";
import { mediaAcceleratorInfoSchema, type MediaAcceleratorInfo } from "./media-accelerator-info.js";
import { memoryInfoSchema, type MemoryInfo } from "./memory-info.js";
import { networkInfoSchema, type NetworkInfo } from "./network-info.js";
import { neuronInfoSchema, type NeuronInfo } from "./neuron-info.js";
import { nitroEnclavesSupportSchema, type NitroEnclavesSupport } from "./nitro-enclaves-support.js";
import { nitroTpmInfoSchema, type NitroTpmInfo } from "./nitro-tpm-info.js";
import { nitroTpmSupportSchema, type NitroTpmSupport } from "./nitro-tpm-support.js";
import { phcSupportSchema, type PhcSupport } from "./phc-support.js";
import { placementGroupInfoSchema, type PlacementGroupInfo } from "./placement-group-info.js";
import { processorInfoSchema, type ProcessorInfo } from "./processor-info.js";
import { rebootMigrationSupportSchema, type RebootMigrationSupport } from "./reboot-migration-support.js";
import { supportedBootModeSchema, type SupportedBootMode } from "./supported-boot-mode.js";
import { supportedRootDeviceTypeSchema, type SupportedRootDeviceType } from "./supported-root-device-type.js";
import { supportedUsageClassSchema, type SupportedUsageClass } from "./supported-usage-class.js";
import {
  supportedVirtualizationTypeSchema,
  type SupportedVirtualizationType,
} from "./supported-virtualization-type.js";
import { vCpuInfoSchema, type VCpuInfo } from "./vcpu-info.js";

export type InstanceTypeInfo = {
  /** The instance type. For more information, see Instance types in the Amazon EC2 User Guide. */
  instanceType?: InstanceTypeVariantZahtdq;
  /** Indicates whether the instance type is current generation. */
  currentGeneration?: boolean;
  /** Indicates whether the instance type is eligible for the free tier. */
  freeTierEligible?: boolean;
  /** Indicates whether the instance type is offered for spot, On-Demand, or Capacity Blocks. */
  supportedUsageClasses?: SupportedUsageClass[];
  /** The supported root device types. */
  supportedRootDeviceTypes?: SupportedRootDeviceType[];
  /** The supported virtualization types. */
  supportedVirtualizationTypes?: SupportedVirtualizationType[];
  /** Indicates whether the instance is a bare metal instance type. */
  bareMetal?: boolean;
  /** The hypervisor for the instance type. */
  hypervisor?: HypervisorAmazonElasticComputeCloudOperationsApi;
  processorInfo?: ProcessorInfo;
  vCpuInfo?: VCpuInfo;
  memoryInfo?: MemoryInfo;
  /** Indicates whether instance storage is supported. */
  instanceStorageSupported?: boolean;
  instanceStorageInfo?: InstanceStorageInfo;
  ebsInfo?: EbsInfo;
  networkInfo?: NetworkInfo;
  gpuInfo?: GpuInfo;
  fpgaInfo?: FpgaInfo;
  placementGroupInfo?: PlacementGroupInfo;
  inferenceAcceleratorInfo?: InferenceAcceleratorInfo;
  /** Indicates whether On-Demand hibernation is supported. */
  hibernationSupported?: boolean;
  /**
   * Indicates whether the instance type is a burstable performance T instance type. For more
   * information, see Burstable performance instances.
   */
  burstablePerformanceSupported?: boolean;
  /** Indicates whether Dedicated Hosts are supported on the instance type. */
  dedicatedHostsSupported?: boolean;
  /** Indicates whether Amazon CloudWatch action based recovery is supported. */
  autoRecoverySupported?: boolean;
  /**
   * The supported boot modes. For more information, see Boot modes in the Amazon EC2 User Guide.
   */
  supportedBootModes?: SupportedBootMode[];
  /** Indicates whether Nitro Enclaves is supported. */
  nitroEnclavesSupport?: NitroEnclavesSupport;
  /** Indicates whether NitroTPM is supported. */
  nitroTpmSupport?: NitroTpmSupport;
  nitroTpmInfo?: NitroTpmInfo;
  mediaAcceleratorInfo?: MediaAcceleratorInfo;
  neuronInfo?: NeuronInfo;
  /** Indicates whether a local Precision Time Protocol (PTP) hardware clock (PHC) is supported. */
  phcSupport?: PhcSupport;
  /**
   * Indicates whether reboot migration during a user-initiated reboot is supported for instances
   * that have a scheduled system-reboot event. For more information, see Enable or disable reboot
   * migration in the Amazon EC2 User Guide.
   */
  rebootMigrationSupport?: RebootMigrationSupport;
  /** Indicates whether the instance type is supported in the current Region. */
  supportedInRegion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeInfoSchema: Schema<InstanceTypeInfo> = s.object<InstanceTypeInfo>(
  {
    instanceType: s.optional(s.lazy(() => instanceTypeVariantZahtdqSchema)),
    currentGeneration: s.optional(s.boolean()),
    freeTierEligible: s.optional(s.boolean()),
    supportedUsageClasses: s.optional(s.array(s.lazy(() => supportedUsageClassSchema))),
    supportedRootDeviceTypes: s.optional(s.array(s.lazy(() => supportedRootDeviceTypeSchema))),
    supportedVirtualizationTypes: s.optional(s.array(s.lazy(() => supportedVirtualizationTypeSchema))),
    bareMetal: s.optional(s.boolean()),
    hypervisor: s.optional(s.lazy(() => hypervisorAmazonElasticComputeCloudOperationsApiSchema)),
    processorInfo: s.optional(s.lazy(() => processorInfoSchema)),
    vCpuInfo: s.optional(s.lazy(() => vCpuInfoSchema)),
    memoryInfo: s.optional(s.lazy(() => memoryInfoSchema)),
    instanceStorageSupported: s.optional(s.boolean()),
    instanceStorageInfo: s.optional(s.lazy(() => instanceStorageInfoSchema)),
    ebsInfo: s.optional(s.lazy(() => ebsInfoSchema)),
    networkInfo: s.optional(s.lazy(() => networkInfoSchema)),
    gpuInfo: s.optional(s.lazy(() => gpuInfoSchema)),
    fpgaInfo: s.optional(s.lazy(() => fpgaInfoSchema)),
    placementGroupInfo: s.optional(s.lazy(() => placementGroupInfoSchema)),
    inferenceAcceleratorInfo: s.optional(s.lazy(() => inferenceAcceleratorInfoSchema)),
    hibernationSupported: s.optional(s.boolean()),
    burstablePerformanceSupported: s.optional(s.boolean()),
    dedicatedHostsSupported: s.optional(s.boolean()),
    autoRecoverySupported: s.optional(s.boolean()),
    supportedBootModes: s.optional(s.array(s.lazy(() => supportedBootModeSchema))),
    nitroEnclavesSupport: s.optional(s.lazy(() => nitroEnclavesSupportSchema)),
    nitroTpmSupport: s.optional(s.lazy(() => nitroTpmSupportSchema)),
    nitroTpmInfo: s.optional(s.lazy(() => nitroTpmInfoSchema)),
    mediaAcceleratorInfo: s.optional(s.lazy(() => mediaAcceleratorInfoSchema)),
    neuronInfo: s.optional(s.lazy(() => neuronInfoSchema)),
    phcSupport: s.optional(s.lazy(() => phcSupportSchema)),
    rebootMigrationSupport: s.optional(s.lazy(() => rebootMigrationSupportSchema)),
    supportedInRegion: s.optional(s.boolean()),
    _keysMap: {
      instanceType: "InstanceType",
      currentGeneration: "CurrentGeneration",
      freeTierEligible: "FreeTierEligible",
      supportedUsageClasses: "SupportedUsageClasses",
      supportedRootDeviceTypes: "SupportedRootDeviceTypes",
      supportedVirtualizationTypes: "SupportedVirtualizationTypes",
      bareMetal: "BareMetal",
      hypervisor: "Hypervisor",
      processorInfo: "ProcessorInfo",
      vCpuInfo: "VCpuInfo",
      memoryInfo: "MemoryInfo",
      instanceStorageSupported: "InstanceStorageSupported",
      instanceStorageInfo: "InstanceStorageInfo",
      ebsInfo: "EbsInfo",
      networkInfo: "NetworkInfo",
      gpuInfo: "GpuInfo",
      fpgaInfo: "FpgaInfo",
      placementGroupInfo: "PlacementGroupInfo",
      inferenceAcceleratorInfo: "InferenceAcceleratorInfo",
      hibernationSupported: "HibernationSupported",
      burstablePerformanceSupported: "BurstablePerformanceSupported",
      dedicatedHostsSupported: "DedicatedHostsSupported",
      autoRecoverySupported: "AutoRecoverySupported",
      supportedBootModes: "SupportedBootModes",
      nitroEnclavesSupport: "NitroEnclavesSupport",
      nitroTpmSupport: "NitroTpmSupport",
      nitroTpmInfo: "NitroTpmInfo",
      mediaAcceleratorInfo: "MediaAcceleratorInfo",
      neuronInfo: "NeuronInfo",
      phcSupport: "PhcSupport",
      rebootMigrationSupport: "RebootMigrationSupport",
      supportedInRegion: "SupportedInRegion",
    },
  },
  { additionalProperties: s.json() },
);
