import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelImageLaunchPermissionRequest = {
  /** The ID of the AMI that was shared with your Amazon Web Services account. */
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

export const cancelImageLaunchPermissionRequestSchema: Schema<CancelImageLaunchPermissionRequest> =
  s.object<CancelImageLaunchPermissionRequest>(
    {
      imageId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        imageId: "ImageId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
