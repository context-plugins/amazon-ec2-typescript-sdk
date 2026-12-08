import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see AMD SEV-SNP.
 */
export const AmdSevSnp = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AmdSevSnp = (typeof AmdSevSnp)[keyof typeof AmdSevSnp] | (string & {});

export const amdSevSnpSchema: EnumSchema<AmdSevSnp> = s.enumOf<AmdSevSnp>(AmdSevSnp);
