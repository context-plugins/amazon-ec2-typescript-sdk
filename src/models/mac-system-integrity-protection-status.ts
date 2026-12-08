import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the overall SIP status for the instance. To enable all SIP settings, specify enabled.
 * To disable all SIP settings, specify disabled.
 */
export const MacSystemIntegrityProtectionStatus = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type MacSystemIntegrityProtectionStatus =
  | (typeof MacSystemIntegrityProtectionStatus)[keyof typeof MacSystemIntegrityProtectionStatus]
  | (string & {});

export const macSystemIntegrityProtectionStatusSchema: EnumSchema<MacSystemIntegrityProtectionStatus> =
  s.enumOf<MacSystemIntegrityProtectionStatus>(MacSystemIntegrityProtectionStatus);
