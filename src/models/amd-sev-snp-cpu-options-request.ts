import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported with M6a, R6a,
 * and C6a instance types only. For more information, see AMD SEV-SNP.
 */
export const AmdSevSnpCpuOptionsRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AmdSevSnpCpuOptionsRequest =
  | (typeof AmdSevSnpCpuOptionsRequest)[keyof typeof AmdSevSnpCpuOptionsRequest]
  | (string & {});

export const amdSevSnpCpuOptionsRequestSchema: EnumSchema<AmdSevSnpCpuOptionsRequest> =
  s.enumOf<AmdSevSnpCpuOptionsRequest>(AmdSevSnpCpuOptionsRequest);
