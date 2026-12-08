import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude Lambda service from account-level encryption enforcement. */
export const LambdaEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type LambdaEnable = (typeof LambdaEnable)[keyof typeof LambdaEnable] | (string & {});

export const lambdaEnableSchema: EnumSchema<LambdaEnable> = s.enumOf<LambdaEnable>(LambdaEnable);
