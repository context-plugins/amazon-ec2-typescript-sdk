import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionResetImageAttributeRequest = {
  /** @default "ResetImageAttribute" */
  action?: "ResetImageAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The attribute to reset (currently you can only reset the launch permission attribute).
   *
   * @default "launchPermission"
   */
  attribute?: "launchPermission";
  /** The ID of the AMI. */
  imageId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetImageAttributeRequestSchema: Schema<ActionResetImageAttributeRequest> =
  s.object<ActionResetImageAttributeRequest>(
    {
      action: s.defaulted(s.literal("ResetImageAttribute"), "ResetImageAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      attribute: s.defaulted(s.literal("launchPermission"), "launchPermission"),
      imageId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        attribute: "Attribute",
        imageId: "ImageId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
