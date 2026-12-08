import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant
 * hardware.
 */
export const TenancyLaunchTemplatePlacement = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type TenancyLaunchTemplatePlacement =
  | (typeof TenancyLaunchTemplatePlacement)[keyof typeof TenancyLaunchTemplatePlacement]
  | (string & {});

export const tenancyLaunchTemplatePlacementSchema: EnumSchema<TenancyLaunchTemplatePlacement> =
  s.enumOf<TenancyLaunchTemplatePlacement>(TenancyLaunchTemplatePlacement);
