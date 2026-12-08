import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Nvram Protections. */
export const NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const nvramProtectionsMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest>(
    NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest,
  );
