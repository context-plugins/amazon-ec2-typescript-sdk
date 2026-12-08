import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Disables the automatic recovery behavior of your instance or sets it to default. */
export const AutoRecoveryLaunchTemplateInstanceMaintenanceOptions = {
  Default: "default",
  Disabled: "disabled",
} as const;
export type AutoRecoveryLaunchTemplateInstanceMaintenanceOptions =
  | (typeof AutoRecoveryLaunchTemplateInstanceMaintenanceOptions)[keyof typeof AutoRecoveryLaunchTemplateInstanceMaintenanceOptions]
  | (string & {});

export const autoRecoveryLaunchTemplateInstanceMaintenanceOptionsSchema: EnumSchema<AutoRecoveryLaunchTemplateInstanceMaintenanceOptions> =
  s.enumOf<AutoRecoveryLaunchTemplateInstanceMaintenanceOptions>(
    AutoRecoveryLaunchTemplateInstanceMaintenanceOptions,
  );
