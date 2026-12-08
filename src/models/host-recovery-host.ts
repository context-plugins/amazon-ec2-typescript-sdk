import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether host recovery is enabled or disabled for the Dedicated Host. */
export const HostRecoveryHost = {
  On: "on",
  Off: "off",
} as const;
export type HostRecoveryHost = (typeof HostRecoveryHost)[keyof typeof HostRecoveryHost] | (string & {});

export const hostRecoveryHostSchema: EnumSchema<HostRecoveryHost> =
  s.enumOf<HostRecoveryHost>(HostRecoveryHost);
