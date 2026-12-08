import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./amd-sev-snp-amazon-elastic-compute-cloud-launch-template-version-api.js";
import {
  nestedVirtualizationCpuOptionsRequestSchema,
  type NestedVirtualizationCpuOptionsRequest,
} from "./nested-virtualization-cpu-options-request.js";

export type LaunchTemplateCpuOptionsRequest = {
  /** The number of CPU cores for the instance. */
  coreCount?: number;
  /**
   * The number of threads per CPU core. To disable multithreading for the instance, specify a value
   * of 1. Otherwise, specify the default value of 2.
   */
  threadsPerCore?: number;
  /**
   * Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported with M6a,
   * R6a, and C6a instance types only. For more information, see AMD SEV-SNP for Amazon EC2
   * instances.
   */
  amdSevSnp?: AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /**
   * Indicates whether to enable the instance for nested virtualization. Nested virtualization is
   * supported only on 8th generation Intel-based instance types (c8i, m8i, r8i, and their flex
   * variants). When nested virtualization is enabled, Virtual Secure Mode (VSM) is automatically
   * disabled for the instance.
   */
  nestedVirtualization?: NestedVirtualizationCpuOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateCpuOptionsRequestSchema: Schema<LaunchTemplateCpuOptionsRequest> =
  s.object<LaunchTemplateCpuOptionsRequest>(
    {
      coreCount: s.optional(s.int()),
      threadsPerCore: s.optional(s.int()),
      amdSevSnp: s.optional(s.lazy(() => amdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApiSchema)),
      nestedVirtualization: s.optional(s.lazy(() => nestedVirtualizationCpuOptionsRequestSchema)),
      _keysMap: {
        coreCount: "CoreCount",
        threadsPerCore: "ThreadsPerCore",
        amdSevSnp: "AmdSevSnp",
        nestedVirtualization: "NestedVirtualization",
      },
    },
    { additionalProperties: s.json() },
  );
