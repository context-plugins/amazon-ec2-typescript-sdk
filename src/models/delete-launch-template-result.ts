import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateSchema, type LaunchTemplate } from "./launch-template.js";

export type DeleteLaunchTemplateResult = {
  launchTemplate?: LaunchTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLaunchTemplateResultSchema: Schema<DeleteLaunchTemplateResult> =
  s.object<DeleteLaunchTemplateResult>(
    {
      launchTemplate: s.optional(s.lazy(() => launchTemplateSchema)),
      _keysMap: {
        launchTemplate: "LaunchTemplate",
      },
    },
    { additionalProperties: s.json() },
  );
