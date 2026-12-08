import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes whether dynamic routing is enabled or disabled for the transit gateway peering
 * attachment.
 */
export const DynamicRouting = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DynamicRouting = (typeof DynamicRouting)[keyof typeof DynamicRouting] | (string & {});

export const dynamicRoutingSchema: EnumSchema<DynamicRouting> = s.enumOf<DynamicRouting>(DynamicRouting);
