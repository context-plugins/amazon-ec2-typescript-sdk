import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tenancy of the Capacity Block. */
export const TenancyCapacityBlockOffering = {
  Default: "default",
  Dedicated: "dedicated",
} as const;
export type TenancyCapacityBlockOffering =
  | (typeof TenancyCapacityBlockOffering)[keyof typeof TenancyCapacityBlockOffering]
  | (string & {});

export const tenancyCapacityBlockOfferingSchema: EnumSchema<TenancyCapacityBlockOffering> =
  s.enumOf<TenancyCapacityBlockOffering>(TenancyCapacityBlockOffering);
