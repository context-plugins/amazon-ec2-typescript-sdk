import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Apple Internal was enabled or disabled by the task. */
export const AppleInternal = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AppleInternal = (typeof AppleInternal)[keyof typeof AppleInternal] | (string & {});

export const appleInternalSchema: EnumSchema<AppleInternal> = s.enumOf<AppleInternal>(AppleInternal);
