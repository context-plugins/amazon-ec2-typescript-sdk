import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tenancy of the instance. */
export const InstanceTenancyVariantUswtzl = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type InstanceTenancyVariantUswtzl =
  | (typeof InstanceTenancyVariantUswtzl)[keyof typeof InstanceTenancyVariantUswtzl]
  | (string & {});

export const instanceTenancyVariantUswtzlSchema: EnumSchema<InstanceTenancyVariantUswtzl> =
  s.enumOf<InstanceTenancyVariantUswtzl>(InstanceTenancyVariantUswtzl);
