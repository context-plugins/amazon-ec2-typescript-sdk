import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables Filesystem Protections. */
export const FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest =
  | (typeof FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest)[keyof typeof FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest]
  | (string & {});

export const filesystemProtectionsMacSystemIntegrityProtectionConfigurationRequestSchema: EnumSchema<FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest> =
  s.enumOf<FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest>(
    FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest,
  );
