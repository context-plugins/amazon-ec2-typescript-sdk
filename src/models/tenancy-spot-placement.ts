import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of
 * dedicated runs on single-tenant hardware. The host tenancy is not supported for Spot Instances.
 */
export const TenancySpotPlacement = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type TenancySpotPlacement =
  | (typeof TenancySpotPlacement)[keyof typeof TenancySpotPlacement]
  | (string & {});

export const tenancySpotPlacementSchema: EnumSchema<TenancySpotPlacement> =
  s.enumOf<TenancySpotPlacement>(TenancySpotPlacement);
