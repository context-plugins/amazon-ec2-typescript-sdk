import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether host maintenance is enabled or disabled for the Dedicated Host. */
export const HostMaintenanceHost = {
  On: "on",
  Off: "off",
} as const;
export type HostMaintenanceHost =
  | (typeof HostMaintenanceHost)[keyof typeof HostMaintenanceHost]
  | (string & {});

export const hostMaintenanceHostSchema: EnumSchema<HostMaintenanceHost> =
  s.enumOf<HostMaintenanceHost>(HostMaintenanceHost);
