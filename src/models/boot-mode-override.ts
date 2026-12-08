import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The boot mode of the new image, which overrides the default boot mode. By default, if you do not
 * specify this parameter, the new image inherits the boot-mode from the source instance. A value of
 * uefi indicates that the image only supports UEFI boot mode. You can specify this parameter only
 * if the current-instance-boot-mode of the source instance is uefi. To find the boot-mode or
 * current-instance-boot-mode of an instance, see DescribeInstances. The operating system contained
 * in the AMI must be configured to support the specified boot mode. For more information, see
 * Instance launch behavior with
 */
export const BootModeOverride = {
  Uefi: "uefi",
} as const;
export type BootModeOverride = (typeof BootModeOverride)[keyof typeof BootModeOverride] | (string & {});

export const bootModeOverrideSchema: EnumSchema<BootModeOverride> =
  s.enumOf<BootModeOverride>(BootModeOverride);
