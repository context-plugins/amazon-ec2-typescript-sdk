import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterImageResult = {
  /** The ID of the newly registered AMI. */
  imageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerImageResultSchema: Schema<RegisterImageResult> = s.object<RegisterImageResult>(
  {
    imageId: s.optional(s.string()),
    _keysMap: {
      imageId: "ImageId",
    },
  },
  { additionalProperties: s.json() },
);
