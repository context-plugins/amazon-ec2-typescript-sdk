import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableImageBlockPublicAccessRequest = {
  /** @default "EnableImageBlockPublicAccess" */
  action?: "EnableImageBlockPublicAccess";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Specify block-new-sharing to enable block public access for AMIs at the account level in the
   * specified Region. This will block any attempt to publicly share your AMIs in the specified
   * Region.
   *
   * @default "block-new-sharing"
   */
  imageBlockPublicAccessState?: "block-new-sharing";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableImageBlockPublicAccessRequestSchema: Schema<ActionEnableImageBlockPublicAccessRequest> =
  s.object<ActionEnableImageBlockPublicAccessRequest>(
    {
      action: s.defaulted(s.literal("EnableImageBlockPublicAccess"), "EnableImageBlockPublicAccess"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageBlockPublicAccessState: s.defaulted(s.literal("block-new-sharing"), "block-new-sharing"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageBlockPublicAccessState: "ImageBlockPublicAccessState",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
