import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachImageWatermarkResult = {
  /**
   * The watermark identifier, in accountId:watermarkName format (for example,
   * 123456789012:approvedAmi).
   */
  watermarkKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachImageWatermarkResultSchema: Schema<AttachImageWatermarkResult> =
  s.object<AttachImageWatermarkResult>(
    {
      watermarkKey: s.optional(s.string()),
      _keysMap: {
        watermarkKey: "WatermarkKey",
      },
    },
    { additionalProperties: s.json() },
  );
