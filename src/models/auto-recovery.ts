import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides information on the current automatic recovery behavior of your instance. */
export const AutoRecovery = {
  Disabled: "disabled",
  Default: "default",
} as const;
export type AutoRecovery = (typeof AutoRecovery)[keyof typeof AutoRecovery] | (string & {});

export const autoRecoverySchema: EnumSchema<AutoRecovery> = s.enumOf<AutoRecovery>(AutoRecovery);
