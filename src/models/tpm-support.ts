import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the image is configured for NitroTPM support, the value is v2.0. For more information, see
 * NitroTPM in the Amazon EC2 User Guide.
 */
export const TpmSupport = {
  V20: "v2.0",
} as const;
export type TpmSupport = (typeof TpmSupport)[keyof typeof TpmSupport] | (string & {});

export const tpmSupportSchema: EnumSchema<TpmSupport> = s.enumOf<TpmSupport>(TpmSupport);
