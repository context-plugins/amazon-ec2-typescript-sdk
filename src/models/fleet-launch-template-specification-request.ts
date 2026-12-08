import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetLaunchTemplateSpecificationRequest = {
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
  /**
   * The base64-encoded user data for instances launched by the fleet. User data is limited to 16
   * KB, in raw form, before it is base64-encoded. Supported only for fleets of type instant.
   */
  launchTemplateSpecificationUserData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetLaunchTemplateSpecificationRequestSchema: Schema<FleetLaunchTemplateSpecificationRequest> =
  s.object<FleetLaunchTemplateSpecificationRequest>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      version: s.optional(s.string()),
      launchTemplateSpecificationUserData: s.optional(s.string()),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        version: "Version",
        launchTemplateSpecificationUserData: "LaunchTemplateSpecificationUserData",
      },
    },
    { additionalProperties: s.json() },
  );
