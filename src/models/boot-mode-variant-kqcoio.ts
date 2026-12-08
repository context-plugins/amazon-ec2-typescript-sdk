import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The boot mode of the virtual machine. The uefi-preferred boot mode isn't supported for importing
 * images. For more information, see Boot modes in the VM Import/Export User Guide.
 */
export const BootModeVariantKqcoio = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
  UefiPreferred: "uefi-preferred",
} as const;
export type BootModeVariantKqcoio =
  | (typeof BootModeVariantKqcoio)[keyof typeof BootModeVariantKqcoio]
  | (string & {});

export const bootModeVariantKqcoioSchema: EnumSchema<BootModeVariantKqcoio> =
  s.enumOf<BootModeVariantKqcoio>(BootModeVariantKqcoio);
