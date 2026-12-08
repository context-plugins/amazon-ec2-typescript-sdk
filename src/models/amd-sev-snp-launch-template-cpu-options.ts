import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see AMD SEV-SNP
 * for Amazon EC2 instances.
 */
export const AmdSevSnpLaunchTemplateCpuOptions = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AmdSevSnpLaunchTemplateCpuOptions =
  | (typeof AmdSevSnpLaunchTemplateCpuOptions)[keyof typeof AmdSevSnpLaunchTemplateCpuOptions]
  | (string & {});

export const amdSevSnpLaunchTemplateCpuOptionsSchema: EnumSchema<AmdSevSnpLaunchTemplateCpuOptions> =
  s.enumOf<AmdSevSnpLaunchTemplateCpuOptions>(AmdSevSnpLaunchTemplateCpuOptions);
