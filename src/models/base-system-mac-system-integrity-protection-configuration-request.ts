import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Base System. */
export const BaseSystemMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type BaseSystemMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof BaseSystemMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof BaseSystemMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const baseSystemMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<BaseSystemMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<BaseSystemMacSystemIntegrityProtectionConfigurationRequest>(
    BaseSystemMacSystemIntegrityProtectionConfigurationRequest,
  );
