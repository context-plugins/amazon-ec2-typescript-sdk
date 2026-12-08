import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetLaunchTemplateSpecification = {
  /**
   * The ID of the launch template. You must specify the LaunchTemplateId or the LaunchTemplateName,
   * but not both.
   */
  launchTemplateId?: string;
  /**
   * The name of the launch template. You must specify the LaunchTemplateName or the
   * LaunchTemplateId, but not both.
   */
  launchTemplateName?: string;
  /**
   * The launch template version number, $Latest, or $Default. You must specify a value, otherwise
   * the request fails. If the value is $Latest, Amazon EC2 uses the latest version of the launch
   * template. If the value is $Default, Amazon EC2 uses the default version of the launch template.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetLaunchTemplateSpecificationSchema: Schema<FleetLaunchTemplateSpecification> =
  s.object<FleetLaunchTemplateSpecification>(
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
