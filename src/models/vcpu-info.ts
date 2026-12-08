import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VCpuInfo = {
  /** The default number of vCPUs for the instance type. */
  defaultVCpus?: number;
  /** The default number of cores for the instance type. */
  defaultCores?: number;
  /** The default number of threads per core for the instance type. */
  defaultThreadsPerCore?: number;
  /** The valid number of cores that can be configured for the instance type. */
  validCores?: number[];
  /** The valid number of threads per core that can be configured for the instance type. */
  validThreadsPerCore?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vCpuInfoSchema: Schema<VCpuInfo> = s.object<VCpuInfo>(
  {
    defaultVCpus: s.optional(s.int()),
    defaultCores: s.optional(s.int()),
    defaultThreadsPerCore: s.optional(s.int()),
    validCores: s.optional(s.array(s.int())),
    validThreadsPerCore: s.optional(s.array(s.int())),
    _keysMap: {
      defaultVCpus: "DefaultVCpus",
      defaultCores: "DefaultCores",
      defaultThreadsPerCore: "DefaultThreadsPerCore",
      validCores: "ValidCores",
      validThreadsPerCore: "ValidThreadsPerCore",
    },
  },
  { additionalProperties: s.json() },
);
