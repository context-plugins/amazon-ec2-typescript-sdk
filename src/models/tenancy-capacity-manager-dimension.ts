import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the EC2 instances associated with this capacity dimension. Valid values are
 * 'default' for shared tenancy, 'dedicated' for dedicated instances, or 'host' for dedicated hosts.
 */
export const TenancyCapacityManagerDimension = {
  Default: "default",
  Dedicated: "dedicated",
} as const;
export type TenancyCapacityManagerDimension =
  | (typeof TenancyCapacityManagerDimension)[keyof typeof TenancyCapacityManagerDimension]
  | (string & {});

export const tenancyCapacityManagerDimensionSchema: EnumSchema<TenancyCapacityManagerDimension> =
  s.enumOf<TenancyCapacityManagerDimension>(TenancyCapacityManagerDimension);
