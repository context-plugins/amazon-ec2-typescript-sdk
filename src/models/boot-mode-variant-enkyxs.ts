import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The boot mode of the AMI. A value of uefi-preferred indicates that the AMI supports both UEFI and
 * Legacy BIOS. The operating system contained in the AMI must be configured to support the
 * specified boot mode. For more information, see Instance launch behavior with Amazon EC2 boot
 * modes in the Amazon EC2 User Guide.
 */
export const BootModeVariantEnkyxs = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
  UefiPreferred: "uefi-preferred",
} as const;
export type BootModeVariantEnkyxs =
  | (typeof BootModeVariantEnkyxs)[keyof typeof BootModeVariantEnkyxs]
  | (string & {});

export const bootModeVariantEnkyxsSchema: EnumSchema<BootModeVariantEnkyxs> =
  s.enumOf<BootModeVariantEnkyxs>(BootModeVariantEnkyxs);
