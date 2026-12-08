import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable or disable host recovery for the Dedicated Host. Host recovery is
 * disabled by default. For more information, see Host recovery in the Amazon EC2 User Guide.
 * Default: off
 */
export const HostRecovery = {
  On: "on",
  Off: "off",
} as const;
export type HostRecovery = (typeof HostRecovery)[keyof typeof HostRecovery] | (string & {});

export const hostRecoverySchema: EnumSchema<HostRecovery> = s.enumOf<HostRecovery>(HostRecovery);
