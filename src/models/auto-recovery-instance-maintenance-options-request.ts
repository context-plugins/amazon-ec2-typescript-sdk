import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Disables the automatic recovery behavior of your instance or sets it to default. For more
 * information, see Simplified automatic recovery.
 */
export const AutoRecoveryInstanceMaintenanceOptionsRequest = {
  Disabled: "disabled",
  Default: "default",
} as const;
export type AutoRecoveryInstanceMaintenanceOptionsRequest =
  | (typeof AutoRecoveryInstanceMaintenanceOptionsRequest)[keyof typeof AutoRecoveryInstanceMaintenanceOptionsRequest]
  | (string & {});

export const autoRecoveryInstanceMaintenanceOptionsRequestSchema: EnumSchema<AutoRecoveryInstanceMaintenanceOptionsRequest> =
  s.enumOf<AutoRecoveryInstanceMaintenanceOptionsRequest>(AutoRecoveryInstanceMaintenanceOptionsRequest);
