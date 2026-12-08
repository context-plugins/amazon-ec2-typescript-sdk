import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportImageLicenseConfigurationRequest = {
  /** The ARN of a license configuration. */
  licenseConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importImageLicenseConfigurationRequestSchema: Schema<ImportImageLicenseConfigurationRequest> =
  s.object<ImportImageLicenseConfigurationRequest>(
    {
      licenseConfigurationArn: s.optional(s.string()),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
