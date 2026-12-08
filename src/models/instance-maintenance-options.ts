import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoRecoverySchema, type AutoRecovery } from "./auto-recovery.js";
import { rebootMigrationSchema, type RebootMigration } from "./reboot-migration.js";

export type InstanceMaintenanceOptions = {
  /** Provides information on the current automatic recovery behavior of your instance. */
  autoRecovery?: AutoRecovery;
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

export const instanceMaintenanceOptionsSchema: Schema<InstanceMaintenanceOptions> =
  s.object<InstanceMaintenanceOptions>(
    {
      autoRecovery: s.optional(s.lazy(() => autoRecoverySchema)),
      rebootMigration: s.optional(s.lazy(() => rebootMigrationSchema)),
      _keysMap: {
        autoRecovery: "AutoRecovery",
        rebootMigration: "RebootMigration",
      },
    },
    { additionalProperties: s.json() },
  );
