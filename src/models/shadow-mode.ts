import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the authorization policy is evaluated in shadow mode. Possible values include:
 * enabled - The authorization policy is evaluated and the results are logged, but access is not
 * enforced. disabled - The authorization policy is enforced.
 */
export const ShadowMode = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type ShadowMode = (typeof ShadowMode)[keyof typeof ShadowMode] | (string & {});

export const shadowModeSchema: EnumSchema<ShadowMode> = s.enumOf<ShadowMode>(ShadowMode);
