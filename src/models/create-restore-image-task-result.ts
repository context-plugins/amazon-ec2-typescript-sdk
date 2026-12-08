import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRestoreImageTaskResult = {
  /** The AMI ID. */
  imageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRestoreImageTaskResultSchema: Schema<CreateRestoreImageTaskResult> =
  s.object<CreateRestoreImageTaskResult>(
    {
      imageId: s.optional(s.string()),
      _keysMap: {
        imageId: "ImageId",
      },
    },
    { additionalProperties: s.json() },
  );
