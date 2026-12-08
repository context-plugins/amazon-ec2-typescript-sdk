import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates SIP was enabled or disabled by the task. */
export const StatusMacSystemIntegrityProtectionConfiguration = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type StatusMacSystemIntegrityProtectionConfiguration =
  | (typeof StatusMacSystemIntegrityProtectionConfiguration)[keyof typeof StatusMacSystemIntegrityProtectionConfiguration]
  | (string & {});

export const statusMacSystemIntegrityProtectionConfigurationSchema: EnumSchema<StatusMacSystemIntegrityProtectionConfiguration> =
  s.enumOf<StatusMacSystemIntegrityProtectionConfiguration>(StatusMacSystemIntegrityProtectionConfiguration);
