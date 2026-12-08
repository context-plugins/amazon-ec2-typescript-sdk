import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachImageWatermarkRequest = {
  /** The ID of the AMI. */
  imageId: string;
  /**
   * The watermark key to remove, in accountId:watermarkName format (for example,
   * 123456789012:approvedAmi).
   */
  watermarkKey: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachImageWatermarkRequestSchema: Schema<DetachImageWatermarkRequest> =
  s.object<DetachImageWatermarkRequest>(
    {
      imageId: s.string(),
      watermarkKey: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        imageId: "ImageId",
        watermarkKey: "WatermarkKey",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
