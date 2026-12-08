import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude Lambda function traffic from encryption enforcement. */
export const LambdaExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type LambdaExclusion = (typeof LambdaExclusion)[keyof typeof LambdaExclusion] | (string & {});

export const lambdaExclusionSchema: EnumSchema<LambdaExclusion> = s.enumOf<LambdaExclusion>(LambdaExclusion);
