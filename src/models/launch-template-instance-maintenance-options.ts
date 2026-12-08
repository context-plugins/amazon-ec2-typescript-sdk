import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRecoveryLaunchTemplateInstanceMaintenanceOptionsSchema,
  type AutoRecoveryLaunchTemplateInstanceMaintenanceOptions,
} from "./auto-recovery-launch-template-instance-maintenance-options.js";

export type LaunchTemplateInstanceMaintenanceOptions = {
  /** Disables the automatic recovery behavior of your instance or sets it to default. */
  autoRecovery?: AutoRecoveryLaunchTemplateInstanceMaintenanceOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceMaintenanceOptionsSchema: Schema<LaunchTemplateInstanceMaintenanceOptions> =
  s.object<LaunchTemplateInstanceMaintenanceOptions>(
    {
      autoRecovery: s.optional(s.lazy(() => autoRecoveryLaunchTemplateInstanceMaintenanceOptionsSchema)),
      _keysMap: {
        autoRecovery: "AutoRecovery",
      },
    },
    { additionalProperties: s.json() },
  );
