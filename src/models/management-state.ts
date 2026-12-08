import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The management state of the resource. For more information about management states, see Monitor
 * CIDR usage by resource in the Amazon VPC IPAM User Guide.
 */
export const ManagementState = {
  Managed: "managed",
  Unmanaged: "unmanaged",
  Ignored: "ignored",
} as const;
export type ManagementState = (typeof ManagementState)[keyof typeof ManagementState] | (string & {});

export const managementStateSchema: EnumSchema<ManagementState> = s.enumOf<ManagementState>(ManagementState);
