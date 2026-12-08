import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enforce the requirement of IMDSv2 on an instance at the time of launch. When
 * enforcement is enabled, the instance can't launch unless IMDSv2 (HttpTokens) is set to required.
 */
export const HttpTokensEnforced = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpTokensEnforced = (typeof HttpTokensEnforced)[keyof typeof HttpTokensEnforced] | (string & {});

export const httpTokensEnforcedSchema: EnumSchema<HttpTokensEnforced> =
  s.enumOf<HttpTokensEnforced>(HttpTokensEnforced);
