import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FastLaunchLaunchTemplateSpecificationResponse = {
  /** The ID of the launch template that the AMI uses for Windows fast launch. */
  launchTemplateId?: string;
  /** The name of the launch template that the AMI uses for Windows fast launch. */
  launchTemplateName?: string;
  /** The version of the launch template that the AMI uses for Windows fast launch. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastLaunchLaunchTemplateSpecificationResponseSchema: Schema<FastLaunchLaunchTemplateSpecificationResponse> =
  s.object<FastLaunchLaunchTemplateSpecificationResponse>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
