import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceleratorCountRequestSchema, type AcceleratorCountRequest } from "./accelerator-count-request.js";
import { acceleratorManufacturerSchema, type AcceleratorManufacturer } from "./accelerator-manufacturer.js";
import { acceleratorNameSchema, type AcceleratorName } from "./accelerator-name.js";
import {
  acceleratorTotalMemoryMiBRequestSchema,
  type AcceleratorTotalMemoryMiBRequest,
} from "./accelerator-total-memory-mi-brequest.js";
import { acceleratorTypeSchema, type AcceleratorType } from "./accelerator-type.js";
import { bareMetalSchema, type BareMetal } from "./bare-metal.js";
import {
  baselineEbsBandwidthMbpsRequestSchema,
  type BaselineEbsBandwidthMbpsRequest,
} from "./baseline-ebs-bandwidth-mbps-request.js";
import {
  baselinePerformanceFactorsRequestSchema,
  type BaselinePerformanceFactorsRequest,
} from "./baseline-performance-factors-request.js";
import { burstablePerformanceSchema, type BurstablePerformance } from "./burstable-performance.js";
import { cpuManufacturerSchema, type CpuManufacturer } from "./cpu-manufacturer.js";
import { instanceGenerationSchema, type InstanceGeneration } from "./instance-generation.js";
import { localStorageTypeSchema, type LocalStorageType } from "./local-storage-type.js";
import { localStorageSchema, type LocalStorage } from "./local-storage.js";
import {
  memoryGiBPerVCpuRequestSchema,
  type MemoryGiBPerVCpuRequest,
} from "./memory-gi-bper-vcpu-request.js";
import { memoryMiBRequestSchema, type MemoryMiBRequest } from "./memory-mi-brequest.js";
import {
  networkBandwidthGbpsRequestSchema,
  type NetworkBandwidthGbpsRequest,
} from "./network-bandwidth-gbps-request.js";
import {
  networkInterfaceCountRequestSchema,
  type NetworkInterfaceCountRequest,
} from "./network-interface-count-request.js";
import {
  totalLocalStorageGbRequestSchema,
  type TotalLocalStorageGbRequest,
} from "./total-local-storage-gb-request.js";
import { vCpuCountRangeRequestSchema, type VCpuCountRangeRequest } from "./vcpu-count-range-request.js";

export type InstanceRequirementsRequest = {
  vCpuCount: VCpuCountRangeRequest;
  memoryMiB: MemoryMiBRequest;
  /**
   * The CPU manufacturers to include. For instance types with Intel CPUs, specify intel. For
   * instance types with AMD CPUs, specify amd. For instance types with Amazon Web Services CPUs,
   * specify amazon-web-services. For instance types with Apple CPUs, specify apple. Don't confuse
   * the CPU manufacturer with the CPU architecture. Instances will be launched with a compatible
   * CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch
   * template. Default: Any manufacturer
   */
  cpuManufacturers?: CpuManufacturer[];
  memoryGiBPerVCpu?: MemoryGiBPerVCpuRequest;
  /**
   * The instance types to exclude. You can use strings with one or more wild cards, represented by
   * an asterisk (*), to exclude an instance family, type, size, or generation. The following are
   * examples: m5.8xlarge, c5*.*, m5a.*, r*, *3*. For example, if you specify c5*,Amazon EC2 will
   * exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you
   * specify m5a.*, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance
   * types. If you specify ExcludedInstanceTypes, you can't specify AllowedInstanceTypes. Default:
   * No excluded instance types
   */
  excludedInstanceTypes?: string[];
  /**
   * Indicates whether current or previous generation instance types are included. The current
   * generation instance types are recommended for use. Current generation instance types are
   * typically the latest two to three generations in each instance family. For more information,
   * see Instance types in the Amazon EC2 User Guide. For current generation instance types, specify
   * current. For previous generation instance types, specify previous. Default: Current and
   * previous generation instance types
   */
  instanceGenerations?: InstanceGeneration[];
  /**
   * [Price protection] The price protection threshold for Spot Instances, as a percentage higher
   * than an identified Spot price. The identified Spot price is the Spot price of the lowest priced
   * current generation C, M, or R instance type with your specified attributes. If no current
   * generation C, M, or R instance type matches your attributes, then the identified Spot price is
   * from the lowest priced current generation instance types, and failing that, from the lowest
   * priced previous generation instance types that match your attributes. When Amazon EC2 selects
   * instance types with your attributes, it
   */
  spotMaxPricePercentageOverLowestPrice?: number;
  /**
   * [Price protection] The price protection threshold for On-Demand Instances, as a percentage
   * higher than an identified On-Demand price. The identified On-Demand price is the price of the
   * lowest priced current generation C, M, or R instance type with your specified attributes. When
   * Amazon EC2 selects instance types with your attributes, it will exclude instance types whose
   * price exceeds your specified threshold. The parameter accepts an integer, which Amazon EC2
   * interprets as a percentage. To indicate no price protection threshold, specify a high value,
   * such as 999999. This parameter is not suppo
   */
  onDemandMaxPricePercentageOverLowestPrice?: number;
  /**
   * Indicates whether bare metal instance types must be included, excluded, or required. To include
   * bare metal instance types, specify included. To require only bare metal instance types, specify
   * required. To exclude bare metal instance types, specify excluded. Default: excluded
   */
  bareMetal?: BareMetal;
  /**
   * Indicates whether burstable performance T instance types are included, excluded, or required.
   * For more information, see Burstable performance instances. To include burstable performance
   * instance types, specify included. To require only burstable performance instance types, specify
   * required. To exclude burstable performance instance types, specify excluded. Default: excluded
   */
  burstablePerformance?: BurstablePerformance;
  /**
   * Indicates whether instance types must support hibernation for On-Demand Instances. This
   * parameter is not supported for GetSpotPlacementScores. Default: false
   */
  requireHibernateSupport?: boolean;
  networkInterfaceCount?: NetworkInterfaceCountRequest;
  /**
   * Indicates whether instance types with instance store volumes are included, excluded, or
   * required. For more information, Amazon EC2 instance store in the Amazon EC2 User Guide. To
   * include instance types with instance store volumes, specify included. To require only instance
   * types with instance store volumes, specify required. To exclude instance types with instance
   * store volumes, specify excluded. Default: included
   */
  localStorage?: LocalStorage;
  /**
   * The type of local storage that is required. For instance types with hard disk drive (HDD)
   * storage, specify hdd. For instance types with solid state drive (SSD) storage, specify ssd.
   * Default: hdd and ssd
   */
  localStorageTypes?: LocalStorageType[];
  totalLocalStorageGb?: TotalLocalStorageGbRequest;
  baselineEbsBandwidthMbps?: BaselineEbsBandwidthMbpsRequest;
  /**
   * The accelerator types that must be on the instance type. For instance types with FPGA
   * accelerators, specify fpga. For instance types with GPU accelerators, specify gpu. For instance
   * types with Inference accelerators, specify inference. For instance types with Media
   * accelerators, specify media. Default: Any accelerator type
   */
  acceleratorTypes?: AcceleratorType[];
  acceleratorCount?: AcceleratorCountRequest;
  /**
   * Indicates whether instance types must have accelerators by specific manufacturers. For instance
   * types with Amazon Web Services devices, specify amazon-web-services. For instance types with
   * AMD devices, specify amd. For instance types with Habana devices, specify habana. For instance
   * types with NVIDIA devices, specify nvidia. For instance types with Xilinx devices, specify
   * xilinx. Default: Any manufacturer
   */
  acceleratorManufacturers?: AcceleratorManufacturer[];
  /**
   * The accelerators that must be on the instance type. For instance types with NVIDIA A10G GPUs,
   * specify a10g. For instance types with NVIDIA A100 GPUs, specify a100. For instance types with
   * NVIDIA H100 GPUs, specify h100. For instance types with Amazon Web Services Inferentia chips,
   * specify inferentia. For instance types with Amazon Web Services Inferentia2 chips, specify
   * inferentia2. For instance types with Habana Gaudi HL-205 GPUs, specify gaudi-hl-205. For
   * instance types with NVIDIA GRID K520 GPUs, specify k520. For instance types with NVIDIA K80
   * GPUs, specify k80. For instance types with NVI
   */
  acceleratorNames?: AcceleratorName[];
  acceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRequest;
  networkBandwidthGbps?: NetworkBandwidthGbpsRequest;
  /**
   * The instance types to apply your specified attributes against. All other instance types are
   * ignored, even if they match your specified attributes. You can use strings with one or more
   * wild cards, represented by an asterisk (*), to allow an instance type, size, or generation. The
   * following are examples: m5.8xlarge, c5*.*, m5a.*, r*, *3*. For example, if you specify
   * c5*,Amazon EC2 will allow the entire C5 instance family, which includes all C5a and C5n
   * instance types. If you specify m5a.*, Amazon EC2 will allow all the M5a instance types, but not
   * the M5n instance types. If you specify AllowedIns
   */
  allowedInstanceTypes?: string[];
  /**
   * [Price protection] The price protection threshold for Spot Instances, as a percentage of an
   * identified On-Demand price. The identified On-Demand price is the price of the lowest priced
   * current generation C, M, or R instance type with your specified attributes. If no current
   * generation C, M, or R instance type matches your attributes, then the identified price is from
   * the lowest priced current generation instance types, and failing that, from the lowest priced
   * previous generation instance types that match your attributes. When Amazon EC2 selects instance
   * types with your attributes, it will excl
   */
  maxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number;
  baselinePerformanceFactors?: BaselinePerformanceFactorsRequest;
  /**
   * Specifies whether instance types must support encrypting in-transit traffic between instances.
   * For more information, including the supported instance types, see Encryption in transit in the
   * Amazon EC2 User Guide. Default: false
   */
  requireEncryptionInTransit?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRequirementsRequestSchema: Schema<InstanceRequirementsRequest> =
  s.object<InstanceRequirementsRequest>(
    {
      vCpuCount: vCpuCountRangeRequestSchema,
      memoryMiB: memoryMiBRequestSchema,
      cpuManufacturers: s.optional(s.array(s.lazy(() => cpuManufacturerSchema))),
      memoryGiBPerVCpu: s.optional(s.lazy(() => memoryGiBPerVCpuRequestSchema)),
      excludedInstanceTypes: s.optional(s.array(s.string())),
      instanceGenerations: s.optional(s.array(s.lazy(() => instanceGenerationSchema))),
      spotMaxPricePercentageOverLowestPrice: s.optional(s.int()),
      onDemandMaxPricePercentageOverLowestPrice: s.optional(s.int()),
      bareMetal: s.optional(s.lazy(() => bareMetalSchema)),
      burstablePerformance: s.optional(s.lazy(() => burstablePerformanceSchema)),
      requireHibernateSupport: s.optional(s.boolean()),
      networkInterfaceCount: s.optional(s.lazy(() => networkInterfaceCountRequestSchema)),
      localStorage: s.optional(s.lazy(() => localStorageSchema)),
      localStorageTypes: s.optional(s.array(s.lazy(() => localStorageTypeSchema))),
      totalLocalStorageGb: s.optional(s.lazy(() => totalLocalStorageGbRequestSchema)),
      baselineEbsBandwidthMbps: s.optional(s.lazy(() => baselineEbsBandwidthMbpsRequestSchema)),
      acceleratorTypes: s.optional(s.array(s.lazy(() => acceleratorTypeSchema))),
      acceleratorCount: s.optional(s.lazy(() => acceleratorCountRequestSchema)),
      acceleratorManufacturers: s.optional(s.array(s.lazy(() => acceleratorManufacturerSchema))),
      acceleratorNames: s.optional(s.array(s.lazy(() => acceleratorNameSchema))),
      acceleratorTotalMemoryMiB: s.optional(s.lazy(() => acceleratorTotalMemoryMiBRequestSchema)),
      networkBandwidthGbps: s.optional(s.lazy(() => networkBandwidthGbpsRequestSchema)),
      allowedInstanceTypes: s.optional(s.array(s.string())),
      maxSpotPriceAsPercentageOfOptimalOnDemandPrice: s.optional(s.int()),
      baselinePerformanceFactors: s.optional(s.lazy(() => baselinePerformanceFactorsRequestSchema)),
      requireEncryptionInTransit: s.optional(s.boolean()),
      _keysMap: {
        vCpuCount: "VCpuCount",
        memoryMiB: "MemoryMiB",
        cpuManufacturers: "CpuManufacturers",
        memoryGiBPerVCpu: "MemoryGiBPerVCpu",
        excludedInstanceTypes: "ExcludedInstanceTypes",
        instanceGenerations: "InstanceGenerations",
        spotMaxPricePercentageOverLowestPrice: "SpotMaxPricePercentageOverLowestPrice",
        onDemandMaxPricePercentageOverLowestPrice: "OnDemandMaxPricePercentageOverLowestPrice",
        bareMetal: "BareMetal",
        burstablePerformance: "BurstablePerformance",
        requireHibernateSupport: "RequireHibernateSupport",
        networkInterfaceCount: "NetworkInterfaceCount",
        localStorage: "LocalStorage",
        localStorageTypes: "LocalStorageTypes",
        totalLocalStorageGb: "TotalLocalStorageGB",
        baselineEbsBandwidthMbps: "BaselineEbsBandwidthMbps",
        acceleratorTypes: "AcceleratorTypes",
        acceleratorCount: "AcceleratorCount",
        acceleratorManufacturers: "AcceleratorManufacturers",
        acceleratorNames: "AcceleratorNames",
        acceleratorTotalMemoryMiB: "AcceleratorTotalMemoryMiB",
        networkBandwidthGbps: "NetworkBandwidthGbps",
        allowedInstanceTypes: "AllowedInstanceTypes",
        maxSpotPriceAsPercentageOfOptimalOnDemandPrice: "MaxSpotPriceAsPercentageOfOptimalOnDemandPrice",
        baselinePerformanceFactors: "BaselinePerformanceFactors",
        requireEncryptionInTransit: "RequireEncryptionInTransit",
      },
    },
    { additionalProperties: s.json() },
  );
