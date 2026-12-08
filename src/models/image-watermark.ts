import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageWatermark = {
  /**
   * The watermark identifier, in accountId:watermarkName format (for example,
   * 123456789012:approvedAmi). The accountId portion is the Amazon Web Services account ID of the
   * watermark creator. The watermarkName portion is customer-provided.
   */
  watermarkKey?: string;
  /** The Region where the watermark was originally attached. */
  sourceImageRegion?: string;
  /** The ID of the AMI to which the watermark was originally attached. */
  sourceImageId?: string;
  /**
   * The creation date of the source AMI, in the following format: YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM.
   */
  sourceImageCreationTime?: Date;
  /**
   * The date and time the watermark was attached to the AMI, in the following format:
   * YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM.
   */
  watermarkCreationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageWatermarkSchema: Schema<ImageWatermark> = s.object<ImageWatermark>(
  {
    watermarkKey: s.optional(s.string()),
    sourceImageRegion: s.optional(s.string()),
    sourceImageId: s.optional(s.string()),
    sourceImageCreationTime: s.optional(s.dateTime()),
    watermarkCreationTime: s.optional(s.dateTime()),
    _keysMap: {
      watermarkKey: "WatermarkKey",
      sourceImageRegion: "SourceImageRegion",
      sourceImageId: "SourceImageId",
      sourceImageCreationTime: "SourceImageCreationTime",
      watermarkCreationTime: "WatermarkCreationTime",
    },
  },
  { additionalProperties: s.json() },
);
