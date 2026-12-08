import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The boot mode of the image. For more information, see Instance launch behavior with Amazon EC2
 * boot modes in the Amazon EC2 User Guide.
 */
export const BootMode = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
  UefiPreferred: "uefi-preferred",
} as const;
export type BootMode = (typeof BootMode)[keyof typeof BootMode] | (string & {});

export const bootModeSchema: EnumSchema<BootMode> = s.enumOf<BootMode>(BootMode);
