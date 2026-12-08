import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Apple Internal. */
export const AppleInternalMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AppleInternalMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof AppleInternalMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof AppleInternalMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const appleInternalMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<AppleInternalMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<AppleInternalMacSystemIntegrityProtectionConfigurationRequest>(
    AppleInternalMacSystemIntegrityProtectionConfigurationRequest,
  );
