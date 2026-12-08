import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Dtrace Restrictions. */
export const DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const dTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest>(
    DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest,
  );
