import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Debugging Restrictions. */
export const DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const debuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest>(
    DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest,
  );
