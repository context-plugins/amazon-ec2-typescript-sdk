import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CopyImageResult = {
  /** The ID of the new AMI. */
  imageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyImageResultSchema: Schema<CopyImageResult> = s.object<CopyImageResult>(
  {
    imageId: s.optional(s.string()),
    _keysMap: {
      imageId: "ImageId",
    },
  },
  { additionalProperties: s.json() },
);
