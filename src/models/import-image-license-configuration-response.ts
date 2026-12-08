import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportImageLicenseConfigurationResponse = {
  /** The ARN of a license configuration. */
  licenseConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importImageLicenseConfigurationResponseSchema: Schema<ImportImageLicenseConfigurationResponse> =
  s.object<ImportImageLicenseConfigurationResponse>(
    {
      licenseConfigurationArn: s.optional(s.string()),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
