import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns enabled or audit-mode if the request succeeds; otherwise, it returns an error. */
export const AllowedImagesSettingsStateEnableAllowedImagesSettingsResult = {
  Enabled: "enabled",
  AuditMode: "audit-mode",
} as const;
export type AllowedImagesSettingsStateEnableAllowedImagesSettingsResult =
  | (typeof AllowedImagesSettingsStateEnableAllowedImagesSettingsResult)[keyof typeof AllowedImagesSettingsStateEnableAllowedImagesSettingsResult]
  | (string & {});

export const allowedImagesSettingsStateEnableAllowedImagesSettingsResultSchema: EnumSchema<AllowedImagesSettingsStateEnableAllowedImagesSettingsResult> =
  s.enumOf<AllowedImagesSettingsStateEnableAllowedImagesSettingsResult>(
    AllowedImagesSettingsStateEnableAllowedImagesSettingsResult,
  );
