import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable the instance for nested virtualization. Nested virtualization is
 * supported only on 8th generation Intel-based instance types (c8i, m8i, r8i, and their flex
 * variants). When nested virtualization is enabled, Virtual Secure Mode (VSM) is automatically
 * disabled for the instance.
 */
export const NestedVirtualizationCpuOptionsRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NestedVirtualizationCpuOptionsRequest =
  | (typeof NestedVirtualizationCpuOptionsRequest)[keyof typeof NestedVirtualizationCpuOptionsRequest]
  | (string & {});

export const nestedVirtualizationCpuOptionsRequestSchema: EnumSchema<NestedVirtualizationCpuOptionsRequest> =
  s.enumOf<NestedVirtualizationCpuOptionsRequest>(NestedVirtualizationCpuOptionsRequest);
