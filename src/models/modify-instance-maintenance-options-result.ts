import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRecoveryModifyInstanceMaintenanceOptionsResultSchema,
  type AutoRecoveryModifyInstanceMaintenanceOptionsResult,
} from "./auto-recovery-modify-instance-maintenance-options-result.js";
import { rebootMigrationSchema, type RebootMigration } from "./reboot-migration.js";

export type ModifyInstanceMaintenanceOptionsResult = {
  /** The ID of the instance. */
  instanceId?: string;
  /** Provides information on the current automatic recovery behavior of your instance. */
  autoRecovery?: AutoRecoveryModifyInstanceMaintenanceOptionsResult;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceMaintenanceOptionsResultSchema: Schema<ModifyInstanceMaintenanceOptionsResult> =
  s.object<ModifyInstanceMaintenanceOptionsResult>(
    {
      instanceId: s.optional(s.string()),
      autoRecovery: s.optional(s.lazy(() => autoRecoveryModifyInstanceMaintenanceOptionsResultSchema)),
      rebootMigration: s.optional(s.lazy(() => rebootMigrationSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        autoRecovery: "AutoRecovery",
        rebootMigration: "RebootMigration",
      },
    },
    { additionalProperties: s.json() },
  );
