import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateSchema, type LaunchTemplate } from "./launch-template.js";
import { validationWarningSchema, type ValidationWarning } from "./validation-warning.js";

export type CreateLaunchTemplateResult = {
  launchTemplate?: LaunchTemplate;
  warning?: ValidationWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLaunchTemplateResultSchema: Schema<CreateLaunchTemplateResult> =
  s.object<CreateLaunchTemplateResult>(
    {
      launchTemplate: s.optional(s.lazy(() => launchTemplateSchema)),
      warning: s.optional(s.lazy(() => validationWarningSchema)),
      _keysMap: {
        launchTemplate: "LaunchTemplate",
        warning: "Warning",
      },
    },
    { additionalProperties: s.json() },
  );
