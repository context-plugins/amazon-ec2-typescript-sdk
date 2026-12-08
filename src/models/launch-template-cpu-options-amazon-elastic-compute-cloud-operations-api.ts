import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amdSevSnpLaunchTemplateCpuOptionsSchema,
  type AmdSevSnpLaunchTemplateCpuOptions,
} from "./amd-sev-snp-launch-template-cpu-options.js";
import { nestedVirtualizationSchema, type NestedVirtualization } from "./nested-virtualization.js";

export type LaunchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApi = {
  /** The number of CPU cores for the instance. */
  coreCount?: number;
  /** The number of threads per CPU core. */
  threadsPerCore?: number;
  /**
   * Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see AMD
   * SEV-SNP for Amazon EC2 instances.
   */
  amdSevSnp?: AmdSevSnpLaunchTemplateCpuOptions;
  /** Indicates whether the instance is enabled for nested virtualization. */
  nestedVirtualization?: NestedVirtualization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApiSchema: Schema<LaunchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApi> =
  s.object<LaunchTemplateCpuOptionsAmazonElasticComputeCloudOperationsApi>(
    {
      coreCount: s.optional(s.int()),
      threadsPerCore: s.optional(s.int()),
      amdSevSnp: s.optional(s.lazy(() => amdSevSnpLaunchTemplateCpuOptionsSchema)),
      nestedVirtualization: s.optional(s.lazy(() => nestedVirtualizationSchema)),
      _keysMap: {
        coreCount: "CoreCount",
        threadsPerCore: "ThreadsPerCore",
        amdSevSnp: "AmdSevSnp",
        nestedVirtualization: "NestedVirtualization",
      },
    },
    { additionalProperties: s.json() },
  );
