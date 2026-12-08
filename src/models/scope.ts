import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the Reserved Instance is applied to instances in a Region or instances in a specific
 * Availability Zone.
 */
export const Scope = {
  AvailabilityZone: "Availability Zone",
  Region: "Region",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
