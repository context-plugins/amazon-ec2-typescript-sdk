import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether reboot migration during a user-initiated reboot is supported for instances that
 * have a scheduled system-reboot event. For more information, see Enable or disable reboot
 * migration in the Amazon EC2 User Guide.
 */
export const RebootMigrationSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
} as const;
export type RebootMigrationSupport =
  | (typeof RebootMigrationSupport)[keyof typeof RebootMigrationSupport]
  | (string & {});

export const rebootMigrationSupportSchema: EnumSchema<RebootMigrationSupport> =
  s.enumOf<RebootMigrationSupport>(RebootMigrationSupport);
