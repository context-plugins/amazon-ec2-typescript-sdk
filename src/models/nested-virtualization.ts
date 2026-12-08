import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the instance is enabled for nested virtualization. */
export const NestedVirtualization = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NestedVirtualization =
  | (typeof NestedVirtualization)[keyof typeof NestedVirtualization]
  | (string & {});

export const nestedVirtualizationSchema: EnumSchema<NestedVirtualization> =
  s.enumOf<NestedVirtualization>(NestedVirtualization);
