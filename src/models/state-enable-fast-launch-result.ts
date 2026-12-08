import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of Windows fast launch for the specified AMI. */
export const StateEnableFastLaunchResult = {
  Enabling: "enabling",
  EnablingFailed: "enabling-failed",
  Enabled: "enabled",
  EnabledFailed: "enabled-failed",
  Disabling: "disabling",
  DisablingFailed: "disabling-failed",
} as const;
export type StateEnableFastLaunchResult =
  | (typeof StateEnableFastLaunchResult)[keyof typeof StateEnableFastLaunchResult]
  | (string & {});

export const stateEnableFastLaunchResultSchema: EnumSchema<StateEnableFastLaunchResult> =
  s.enumOf<StateEnableFastLaunchResult>(StateEnableFastLaunchResult);
