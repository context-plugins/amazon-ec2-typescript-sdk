import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy for the instance. For T3 instances, you must launch the instance on a Dedicated Host
 * to use a tenancy of host. You can't change the tenancy from host to dedicated or default.
 * Attempting to make one of these unsupported tenancy changes results in an InvalidRequest error
 * code.
 */
export const TenancyHost = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type TenancyHost = (typeof TenancyHost)[keyof typeof TenancyHost] | (string & {});

export const tenancyHostSchema: EnumSchema<TenancyHost> = s.enumOf<TenancyHost>(TenancyHost);
