import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines if exclusions are allowed. If you have enabled VPC BPA at the Organization level,
 * exclusions may be not-allowed. Otherwise, they are allowed.
 */
export const ExclusionsAllowed = {
  Allowed: "allowed",
  NotAllowed: "not-allowed",
} as const;
export type ExclusionsAllowed = (typeof ExclusionsAllowed)[keyof typeof ExclusionsAllowed] | (string & {});

export const exclusionsAllowedSchema: EnumSchema<ExclusionsAllowed> =
  s.enumOf<ExclusionsAllowed>(ExclusionsAllowed);
