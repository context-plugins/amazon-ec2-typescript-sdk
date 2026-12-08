import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the authorization policy is evaluated in shadow mode. Possible values include:
 * enabled - The authorization policy is evaluated and the results are logged, but access is not
 * enforced. disabled - The authorization policy is enforced. The default value is disabled.
 */
export const ShadowModeVariantTsgfxx = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type ShadowModeVariantTsgfxx =
  | (typeof ShadowModeVariantTsgfxx)[keyof typeof ShadowModeVariantTsgfxx]
  | (string & {});

export const shadowModeVariantTsgfxxSchema: EnumSchema<ShadowModeVariantTsgfxx> =
  s.enumOf<ShadowModeVariantTsgfxx>(ShadowModeVariantTsgfxx);
