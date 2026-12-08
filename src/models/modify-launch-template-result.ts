import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateSchema, type LaunchTemplate } from "./launch-template.js";

export type ModifyLaunchTemplateResult = {
  launchTemplate?: LaunchTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyLaunchTemplateResultSchema: Schema<ModifyLaunchTemplateResult> =
  s.object<ModifyLaunchTemplateResult>(
    {
      launchTemplate: s.optional(s.lazy(() => launchTemplateSchema)),
      _keysMap: {
        launchTemplate: "LaunchTemplate",
      },
    },
    { additionalProperties: s.json() },
  );
