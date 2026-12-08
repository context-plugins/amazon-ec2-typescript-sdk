import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableFastLaunchRequest = {
  /** @default "DisableFastLaunch" */
  action?: "DisableFastLaunch";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** Specify the ID of the image for which to disable Windows fast launch. */
  imageId: string;
  /**
   * Forces the image settings to turn off Windows fast launch for your Windows AMI. This parameter
   * overrides any errors that are encountered while cleaning up resources in your account.
   */
  force?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableFastLaunchRequestSchema: Schema<ActionDisableFastLaunchRequest> =
  s.object<ActionDisableFastLaunchRequest>(
    {
      action: s.defaulted(s.literal("DisableFastLaunch"), "DisableFastLaunch"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      force: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        force: "Force",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
