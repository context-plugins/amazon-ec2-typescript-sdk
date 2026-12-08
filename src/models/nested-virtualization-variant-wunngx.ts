import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable or disable nested virtualization for the instance. When nested
 * virtualization is enabled, Virtual Secure Mode (VSM) is automatically disabled for the instance.
 */
export const NestedVirtualizationVariantWunngx = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NestedVirtualizationVariantWunngx =
  | (typeof NestedVirtualizationVariantWunngx)[keyof typeof NestedVirtualizationVariantWunngx]
  | (string & {});

export const nestedVirtualizationVariantWunngxSchema: EnumSchema<NestedVirtualizationVariantWunngx> =
  s.enumOf<NestedVirtualizationVariantWunngx>(NestedVirtualizationVariantWunngx);
