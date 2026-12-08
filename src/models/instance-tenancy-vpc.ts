import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The allowed tenancy of instances launched into the VPC. */
export const InstanceTenancyVpc = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type InstanceTenancyVpc = (typeof InstanceTenancyVpc)[keyof typeof InstanceTenancyVpc] | (string & {});

export const instanceTenancyVpcSchema: EnumSchema<InstanceTenancyVpc> =
  s.enumOf<InstanceTenancyVpc>(InstanceTenancyVpc);
