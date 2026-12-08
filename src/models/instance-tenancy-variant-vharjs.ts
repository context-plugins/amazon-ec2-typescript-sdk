import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the instances covered by the reservation. A Reserved Instance with a tenancy of
 * dedicated is applied to instances that run in a VPC on single-tenant hardware (i.e., Dedicated
 * Instances). Important: The host value cannot be used with this parameter. Use the default or
 * dedicated values only. Default: default
 */
export const InstanceTenancyVariantVharjs = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type InstanceTenancyVariantVharjs =
  | (typeof InstanceTenancyVariantVharjs)[keyof typeof InstanceTenancyVariantVharjs]
  | (string & {});

export const instanceTenancyVariantVharjsSchema: EnumSchema<InstanceTenancyVariantVharjs> =
  s.enumOf<InstanceTenancyVariantVharjs>(InstanceTenancyVariantVharjs);
