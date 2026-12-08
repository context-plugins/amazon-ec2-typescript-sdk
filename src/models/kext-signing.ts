import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Kext Signing was enabled or disabled by the task. */
export const KextSigning = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type KextSigning = (typeof KextSigning)[keyof typeof KextSigning] | (string & {});

export const kextSigningSchema: EnumSchema<KextSigning> = s.enumOf<KextSigning>(KextSigning);
