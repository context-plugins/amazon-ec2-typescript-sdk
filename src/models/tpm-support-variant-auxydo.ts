import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to v2.0 to enable Trusted Platform Module (TPM) support. For more information, see NitroTPM
 * in the Amazon EC2 User Guide.
 */
export const TpmSupportVariantAuxydo = {
  V20: "v2.0",
} as const;
export type TpmSupportVariantAuxydo =
  | (typeof TpmSupportVariantAuxydo)[keyof typeof TpmSupportVariantAuxydo]
  | (string & {});

export const tpmSupportVariantAuxydoSchema: EnumSchema<TpmSupportVariantAuxydo> =
  s.enumOf<TpmSupportVariantAuxydo>(TpmSupportVariantAuxydo);
