import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Dtrace Restrictions was enabled or disabled by the task. */
export const DTraceRestrictions = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type DTraceRestrictions = (typeof DTraceRestrictions)[keyof typeof DTraceRestrictions] | (string & {});

export const dTraceRestrictionsSchema: EnumSchema<DTraceRestrictions> =
  s.enumOf<DTraceRestrictions>(DTraceRestrictions);
