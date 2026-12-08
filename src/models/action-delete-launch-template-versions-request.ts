import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLaunchTemplateVersionsRequest = {
  /** @default "DeleteLaunchTemplateVersions" */
  action?: "DeleteLaunchTemplateVersions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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
  /**
   * The version numbers of one or more launch template versions to delete. You can specify up to
   * 200 launch template version numbers.
   */
  versions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLaunchTemplateVersionsRequestSchema: Schema<ActionDeleteLaunchTemplateVersionsRequest> =
  s.object<ActionDeleteLaunchTemplateVersionsRequest>(
    {
      action: s.defaulted(s.literal("DeleteLaunchTemplateVersions"), "DeleteLaunchTemplateVersions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      versions: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        versions: "Versions",
      },
    },
    { additionalProperties: s.json() },
  );
