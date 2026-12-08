import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the Dedicated Host supports multiple instance types of the same instance
 * family. If the value is on, the Dedicated Host supports multiple instance types in the instance
 * family. If the value is off, the Dedicated Host supports a single instance type only.
 */
export const AllowsMultipleInstanceTypes = {
  On: "on",
  Off: "off",
} as const;
export type AllowsMultipleInstanceTypes =
  | (typeof AllowsMultipleInstanceTypes)[keyof typeof AllowsMultipleInstanceTypes]
  | (string & {});

export const allowsMultipleInstanceTypesSchema: EnumSchema<AllowsMultipleInstanceTypes> =
  s.enumOf<AllowsMultipleInstanceTypes>(AllowsMultipleInstanceTypes);
