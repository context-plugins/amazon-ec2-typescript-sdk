import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption mode for the VPC Encryption Control configuration. */
export const ModeVpcEncryptionControl = {
  Monitor: "monitor",
  Enforce: "enforce",
} as const;
export type ModeVpcEncryptionControl =
  | (typeof ModeVpcEncryptionControl)[keyof typeof ModeVpcEncryptionControl]
  | (string & {});

export const modeVpcEncryptionControlSchema: EnumSchema<ModeVpcEncryptionControl> =
  s.enumOf<ModeVpcEncryptionControl>(ModeVpcEncryptionControl);
