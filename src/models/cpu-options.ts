import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amdSevSnpSchema, type AmdSevSnp } from "./amd-sev-snp.js";
import { nestedVirtualizationSchema, type NestedVirtualization } from "./nested-virtualization.js";

export type CpuOptions = {
  /** The number of CPU cores for the instance. */
  coreCount?: number;
  /** The number of threads per CPU core. */
  threadsPerCore?: number;
  /**
   * Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see AMD
   * SEV-SNP.
   */
  amdSevSnp?: AmdSevSnp;
  /** Indicates whether the instance is enabled for nested virtualization. */
  nestedVirtualization?: NestedVirtualization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cpuOptionsSchema: Schema<CpuOptions> = s.object<CpuOptions>(
  {
    coreCount: s.optional(s.int()),
    threadsPerCore: s.optional(s.int()),
    amdSevSnp: s.optional(s.lazy(() => amdSevSnpSchema)),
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
