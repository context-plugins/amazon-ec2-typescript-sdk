import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable or disable host maintenance for the Dedicated Host. For more
 * information, see Host maintenance in the Amazon EC2 User Guide.
 */
export const HostMaintenance = {
  On: "on",
  Off: "off",
} as const;
export type HostMaintenance = (typeof HostMaintenance)[keyof typeof HostMaintenance] | (string & {});

export const hostMaintenanceSchema: EnumSchema<HostMaintenance> = s.enumOf<HostMaintenance>(HostMaintenance);
