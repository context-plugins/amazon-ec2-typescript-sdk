import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the host accepts any untargeted instance launches that match its instance type
 * configuration, or if it only accepts Host tenancy instance launches that specify its unique host
 * ID. For more information, see Understanding auto-placement and affinity in the Amazon EC2 User
 * Guide. Default: off
 */
export const AutoPlacement = {
  On: "on",
  Off: "off",
} as const;
export type AutoPlacement = (typeof AutoPlacement)[keyof typeof AutoPlacement] | (string & {});

export const autoPlacementSchema: EnumSchema<AutoPlacement> = s.enumOf<AutoPlacement>(AutoPlacement);
