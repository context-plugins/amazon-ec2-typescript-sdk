import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of Windows fast launch for the specified Windows AMI. */
export const StateEnabling = {
  Enabling: "enabling",
  EnablingFailed: "enabling-failed",
  Enabled: "enabled",
  EnabledFailed: "enabled-failed",
  Disabling: "disabling",
  DisablingFailed: "disabling-failed",
} as const;
export type StateEnabling = (typeof StateEnabling)[keyof typeof StateEnabling] | (string & {});

export const stateEnablingSchema: EnumSchema<StateEnabling> = s.enumOf<StateEnabling>(StateEnabling);
