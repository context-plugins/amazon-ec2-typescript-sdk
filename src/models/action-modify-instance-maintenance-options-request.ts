import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRecoveryLaunchTemplateInstanceMaintenanceOptionsSchema,
  type AutoRecoveryLaunchTemplateInstanceMaintenanceOptions,
} from "./auto-recovery-launch-template-instance-maintenance-options.js";
import { rebootMigrationSchema, type RebootMigration } from "./reboot-migration.js";

export type ActionModifyInstanceMaintenanceOptionsRequest = {
  /** @default "ModifyInstanceMaintenanceOptions" */
  action?: "ModifyInstanceMaintenanceOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance. */
  instanceId: string;
  /** Disables the automatic recovery behavior of your instance or sets it to default. */
  autoRecovery?: AutoRecoveryLaunchTemplateInstanceMaintenanceOptions;
  /**
   * Specifies whether to attempt reboot migration during a user-initiated reboot of an instance
   * that has a scheduled system-reboot event: default - Amazon EC2 attempts to migrate the instance
   * to new hardware (reboot migration). If successful, the system-reboot event is cleared. If
   * unsuccessful, an in-place reboot occurs and the event remains scheduled. disabled - Amazon EC2
   * keeps the instance on the same hardware (in-place reboot). The system-reboot event remains
   * scheduled. This setting only applies to supported instances that have a scheduled reboot event.
   * For more information, see Enable or disa
   */
  rebootMigration?: RebootMigration;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceMaintenanceOptionsRequestSchema: Schema<ActionModifyInstanceMaintenanceOptionsRequest> =
  s.object<ActionModifyInstanceMaintenanceOptionsRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceMaintenanceOptions"), "ModifyInstanceMaintenanceOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      autoRecovery: s.optional(s.lazy(() => autoRecoveryLaunchTemplateInstanceMaintenanceOptionsSchema)),
      rebootMigration: s.optional(s.lazy(() => rebootMigrationSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        autoRecovery: "AutoRecovery",
        rebootMigration: "RebootMigration",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
