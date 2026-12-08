import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAttachImageWatermarkRequest = {
  /** @default "AttachImageWatermark" */
  action?: "AttachImageWatermark";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the AMI. */
  imageId: string;
  /**
   * The name for the watermark. Combined with the caller's account ID to form the WatermarkKey
   * (accountId:watermarkName). Constraints: 3-128 alphanumeric characters, parentheses (()), square
   * brackets ([]), spaces ( ), periods (.), slashes (/), dashes (-), single quotes ('), at-signs
   * (@), or underscores(_)
   */
  watermarkName: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachImageWatermarkRequestSchema: Schema<ActionAttachImageWatermarkRequest> =
  s.object<ActionAttachImageWatermarkRequest>(
    {
      action: s.defaulted(s.literal("AttachImageWatermark"), "AttachImageWatermark"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      watermarkName: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        watermarkName: "WatermarkName",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
