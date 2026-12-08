import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FastLaunchLaunchTemplateSpecificationRequest = {
  /** Specify the ID of the launch template that the AMI should use for Windows fast launch. */
  launchTemplateId?: string;
  /** Specify the name of the launch template that the AMI should use for Windows fast launch. */
  launchTemplateName?: string;
  /** Specify the version of the launch template that the AMI should use for Windows fast launch. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastLaunchLaunchTemplateSpecificationRequestSchema: Schema<FastLaunchLaunchTemplateSpecificationRequest> =
  s.object<FastLaunchLaunchTemplateSpecificationRequest>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      version: s.string(),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
