import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to enforce the requirement of IMDSv2 on an instance at the time of launch. When
 * enforcement is enabled, the instance can't launch unless IMDSv2 (HttpTokens) is set to required.
 * For more information, see Enforce IMDSv2 at the account level in the Amazon EC2 User Guide.
 */
export const HttpTokensEnforcedNopreference = {
  Disabled: "disabled",
  Enabled: "enabled",
  NoPreference: "no-preference",
} as const;
export type HttpTokensEnforcedNopreference =
  | (typeof HttpTokensEnforcedNopreference)[keyof typeof HttpTokensEnforcedNopreference]
  | (string & {});

export const httpTokensEnforcedNopreferenceSchema: EnumSchema<HttpTokensEnforcedNopreference> =
  s.enumOf<HttpTokensEnforcedNopreference>(HttpTokensEnforcedNopreference);
