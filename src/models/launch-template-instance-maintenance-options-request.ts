import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRecoveryInstanceMaintenanceOptionsRequestSchema,
  type AutoRecoveryInstanceMaintenanceOptionsRequest,
} from "./auto-recovery-instance-maintenance-options-request.js";

export type LaunchTemplateInstanceMaintenanceOptionsRequest = {
  /**
   * Disables the automatic recovery behavior of your instance or sets it to default. For more
   * information, see Simplified automatic recovery.
   */
  autoRecovery?: AutoRecoveryInstanceMaintenanceOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceMaintenanceOptionsRequestSchema: Schema<LaunchTemplateInstanceMaintenanceOptionsRequest> =
  s.object<LaunchTemplateInstanceMaintenanceOptionsRequest>(
    {
      autoRecovery: s.optional(s.lazy(() => autoRecoveryInstanceMaintenanceOptionsRequestSchema)),
      _keysMap: {
        autoRecovery: "AutoRecovery",
      },
    },
    { additionalProperties: s.json() },
  );
