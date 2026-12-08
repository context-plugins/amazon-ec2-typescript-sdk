import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyLaunchTemplateRequest = {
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
  /** The version number of the launch template to set as the default version. */
  defaultVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyLaunchTemplateRequestSchema: Schema<ModifyLaunchTemplateRequest> =
  s.object<ModifyLaunchTemplateRequest>(
    {
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      defaultVersion: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        clientToken: "ClientToken",
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        defaultVersion: "DefaultVersion",
      },
    },
    { additionalProperties: s.json() },
  );
