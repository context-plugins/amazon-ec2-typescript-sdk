import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The boot mode that is used to boot the instance at launch or start. For more information, see
 * Boot modes in the Amazon EC2 User Guide.
 */
export const CurrentInstanceBootMode = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
} as const;
export type CurrentInstanceBootMode =
  | (typeof CurrentInstanceBootMode)[keyof typeof CurrentInstanceBootMode]
  | (string & {});

export const currentInstanceBootModeSchema: EnumSchema<CurrentInstanceBootMode> =
  s.enumOf<CurrentInstanceBootMode>(CurrentInstanceBootMode);
