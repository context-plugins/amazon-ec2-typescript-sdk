import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Debugging Restrictions was enabled or disabled by the task. */
export const DebuggingRestrictions = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type DebuggingRestrictions =
  | (typeof DebuggingRestrictions)[keyof typeof DebuggingRestrictions]
  | (string & {});

export const debuggingRestrictionsSchema: EnumSchema<DebuggingRestrictions> =
  s.enumOf<DebuggingRestrictions>(DebuggingRestrictions);
