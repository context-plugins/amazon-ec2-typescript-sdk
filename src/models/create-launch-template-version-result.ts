import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateVersionSchema, type LaunchTemplateVersion } from "./launch-template-version.js";
import { validationWarningSchema, type ValidationWarning } from "./validation-warning.js";

export type CreateLaunchTemplateVersionResult = {
  launchTemplateVersion?: LaunchTemplateVersion;
  warning?: ValidationWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLaunchTemplateVersionResultSchema: Schema<CreateLaunchTemplateVersionResult> =
  s.object<CreateLaunchTemplateVersionResult>(
    {
      launchTemplateVersion: s.optional(s.lazy(() => launchTemplateVersionSchema)),
      warning: s.optional(s.lazy(() => validationWarningSchema)),
      _keysMap: {
        launchTemplateVersion: "LaunchTemplateVersion",
        warning: "Warning",
      },
    },
    { additionalProperties: s.json() },
  );
