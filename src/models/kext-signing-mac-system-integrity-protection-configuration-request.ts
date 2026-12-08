import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Kext Signing. */
export const KextSigningMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type KextSigningMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof KextSigningMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof KextSigningMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const kextSigningMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<KextSigningMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<KextSigningMacSystemIntegrityProtectionConfigurationRequest>(
    KextSigningMacSystemIntegrityProtectionConfigurationRequest,
  );
