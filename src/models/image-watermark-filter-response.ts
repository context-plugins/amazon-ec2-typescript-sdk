import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageWatermarkFilterResponse = {
  /** The accountId:name of the watermark. Supports wildcards (*, ?). */
  watermarkKey?: string;
  /** The Region where the watermark was originally created. Supports wildcards (*, ?). */
  sourceImageRegion?: string;
  /**
   * The maximum number of days that have elapsed since the source image was created. Constraints:
   * Minimum value of 0. Maximum value of 2147483647.
   */
  maximumDaysSinceSourceImageCreated?: number;
  /**
   * The maximum number of days that have elapsed since the watermark was attached to the image.
   * Constraints: Minimum value of 0. Maximum value of 2147483647.
   */
  maximumDaysSinceWatermarkCreated?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageWatermarkFilterResponseSchema: Schema<ImageWatermarkFilterResponse> =
  s.object<ImageWatermarkFilterResponse>(
    {
      watermarkKey: s.optional(s.string()),
      sourceImageRegion: s.optional(s.string()),
      maximumDaysSinceSourceImageCreated: s.optional(s.int()),
      maximumDaysSinceWatermarkCreated: s.optional(s.int()),
      _keysMap: {
        watermarkKey: "WatermarkKey",
        sourceImageRegion: "SourceImageRegion",
        maximumDaysSinceSourceImageCreated: "MaximumDaysSinceSourceImageCreated",
        maximumDaysSinceWatermarkCreated: "MaximumDaysSinceWatermarkCreated",
      },
    },
    { additionalProperties: s.json() },
  );
