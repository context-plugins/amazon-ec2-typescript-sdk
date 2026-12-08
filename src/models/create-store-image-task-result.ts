import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStoreImageTaskResult = {
  /** The name of the stored AMI object in the S3 bucket. */
  objectKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStoreImageTaskResultSchema: Schema<CreateStoreImageTaskResult> =
  s.object<CreateStoreImageTaskResult>(
    {
      objectKey: s.optional(s.string()),
      _keysMap: {
        objectKey: "ObjectKey",
      },
    },
    { additionalProperties: s.json() },
  );
