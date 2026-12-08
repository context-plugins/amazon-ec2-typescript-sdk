import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the instance is enabled for nested virtualization. */
export const NestedVirtualizationLaunchTemplateCpuOptions = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NestedVirtualizationLaunchTemplateCpuOptions =
  | (typeof NestedVirtualizationLaunchTemplateCpuOptions)[keyof typeof NestedVirtualizationLaunchTemplateCpuOptions]
  | (string & {});

export const nestedVirtualizationLaunchTemplateCpuOptionsSchema: EnumSchema<NestedVirtualizationLaunchTemplateCpuOptions> =
  s.enumOf<NestedVirtualizationLaunchTemplateCpuOptions>(NestedVirtualizationLaunchTemplateCpuOptions);
