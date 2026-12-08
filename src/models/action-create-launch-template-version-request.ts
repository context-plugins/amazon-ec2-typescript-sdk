import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  requestLaunchTemplateDataSchema,
  type RequestLaunchTemplateData,
} from "./request-launch-template-data.js";

export type ActionCreateLaunchTemplateVersionRequest = {
  /** @default "CreateLaunchTemplateVersion" */
  action?: "CreateLaunchTemplateVersion";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If a
   * client token isn't specified, a randomly generated token is used in the request to ensure
   * idempotency. For more information, see Ensuring idempotency. Constraint: Maximum 128 ASCII
   * characters.
   */
  clientToken?: string;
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
   * The version of the launch template on which to base the new version. Snapshots applied to the
   * block device mapping are ignored when creating a new version unless they are explicitly
   * included. If you specify this parameter, the new version inherits the launch parameters from
   * the source version. If you specify additional launch parameters for the new version, they
   * overwrite any corresponding launch parameters inherited from the source version. If you omit
   * this parameter, the new version contains only the launch parameters that you specify for the
   * new version.
   */
  sourceVersion?: string;
  /** A description for the version of the launch template. */
  versionDescription?: string;
  launchTemplateData: RequestLaunchTemplateData;
  /**
   * If true, and if a Systems Manager parameter is specified for ImageId, the AMI ID is displayed
   * in the response for imageID. For more information, see Use a Systems Manager parameter instead
   * of an AMI ID in the Amazon EC2 User Guide. Default: false
   */
  resolveAlias?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLaunchTemplateVersionRequestSchema: Schema<ActionCreateLaunchTemplateVersionRequest> =
  s.object<ActionCreateLaunchTemplateVersionRequest>(
    {
      action: s.defaulted(s.literal("CreateLaunchTemplateVersion"), "CreateLaunchTemplateVersion"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      sourceVersion: s.optional(s.string()),
      versionDescription: s.optional(s.string()),
      launchTemplateData: requestLaunchTemplateDataSchema,
      resolveAlias: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        sourceVersion: "SourceVersion",
        versionDescription: "VersionDescription",
        launchTemplateData: "LaunchTemplateData",
        resolveAlias: "ResolveAlias",
      },
    },
    { additionalProperties: s.json() },
  );
