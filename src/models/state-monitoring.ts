import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled. */
export const StateMonitoring = {
  Disabled: "disabled",
  Disabling: "disabling",
  Enabled: "enabled",
  Pending: "pending",
} as const;
export type StateMonitoring = (typeof StateMonitoring)[keyof typeof StateMonitoring] | (string & {});

export const stateMonitoringSchema: EnumSchema<StateMonitoring> = s.enumOf<StateMonitoring>(StateMonitoring);
