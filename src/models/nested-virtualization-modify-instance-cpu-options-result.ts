import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether nested virtualization has been enabled or disabled. */
export const NestedVirtualizationModifyInstanceCpuOptionsResult = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NestedVirtualizationModifyInstanceCpuOptionsResult =
  | (typeof NestedVirtualizationModifyInstanceCpuOptionsResult)[keyof typeof NestedVirtualizationModifyInstanceCpuOptionsResult]
  | (string & {});

export const nestedVirtualizationModifyInstanceCpuOptionsResultSchema: EnumSchema<NestedVirtualizationModifyInstanceCpuOptionsResult> =
  s.enumOf<NestedVirtualizationModifyInstanceCpuOptionsResult>(
    NestedVirtualizationModifyInstanceCpuOptionsResult,
  );
