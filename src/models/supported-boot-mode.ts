import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedBootMode = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
} as const;
export type SupportedBootMode = (typeof SupportedBootMode)[keyof typeof SupportedBootMode] | (string & {});

export const supportedBootModeSchema: EnumSchema<SupportedBootMode> =
  s.enumOf<SupportedBootMode>(SupportedBootMode);
