import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLaunchTemplateRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLaunchTemplateRequestSchema: Schema<DeleteLaunchTemplateRequest> =
  s.object<DeleteLaunchTemplateRequest>(
    {
      dryRun: s.optional(s.boolean()),
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
      },
    },
    { additionalProperties: s.json() },
  );
