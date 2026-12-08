import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify enabled to apply the image criteria specified by the Allowed AMIs settings. Specify
 * audit-mode so that you can check which AMIs will be allowed or not allowed by the image criteria.
 */
export const AllowedImagesSettingsStateEnabled = {
  Enabled: "enabled",
  AuditMode: "audit-mode",
} as const;
export type AllowedImagesSettingsStateEnabled =
  | (typeof AllowedImagesSettingsStateEnabled)[keyof typeof AllowedImagesSettingsStateEnabled]
  | (string & {});

export const allowedImagesSettingsStateEnabledSchema: EnumSchema<AllowedImagesSettingsStateEnabled> =
  s.enumOf<AllowedImagesSettingsStateEnabled>(AllowedImagesSettingsStateEnabled);
