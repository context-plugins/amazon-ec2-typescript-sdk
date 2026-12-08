import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current encryption state of the resource. */
export const EncryptionState = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type EncryptionState = (typeof EncryptionState)[keyof typeof EncryptionState] | (string & {});

export const encryptionStateSchema: EnumSchema<EncryptionState> = s.enumOf<EncryptionState>(EncryptionState);
