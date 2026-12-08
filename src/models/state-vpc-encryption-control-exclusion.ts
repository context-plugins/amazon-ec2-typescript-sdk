import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the exclusion configuration. */
export const StateVpcEncryptionControlExclusion = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type StateVpcEncryptionControlExclusion =
  | (typeof StateVpcEncryptionControlExclusion)[keyof typeof StateVpcEncryptionControlExclusion]
  | (string & {});

export const stateVpcEncryptionControlExclusionSchema: EnumSchema<StateVpcEncryptionControlExclusion> =
  s.enumOf<StateVpcEncryptionControlExclusion>(StateVpcEncryptionControlExclusion);
