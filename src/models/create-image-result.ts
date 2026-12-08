import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateImageResult = {
  /** The ID of the new AMI. */
  imageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createImageResultSchema: Schema<CreateImageResult> = s.object<CreateImageResult>(
  {
    imageId: s.optional(s.string()),
    _keysMap: {
      imageId: "ImageId",
    },
  },
  { additionalProperties: s.json() },
);
