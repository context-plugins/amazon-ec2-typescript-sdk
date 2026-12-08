import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateSpecification = {
  /**
   * The ID of the launch template. You must specify either the launch template ID or the launch
   * template name, but not both.
   */
  launchTemplateId?: string;
  /**
   * The name of the launch template. You must specify either the launch template ID or the launch
   * template name, but not both.
   */
  launchTemplateName?: string;
  /**
   * The launch template version number, $Latest, or $Default. A value of $Latest uses the latest
   * version of the launch template. A value of $Default uses the default version of the launch
   * template. Default: The default version of the launch template.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSpecificationSchema: Schema<LaunchTemplateSpecification> =
  s.object<LaunchTemplateSpecification>(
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
