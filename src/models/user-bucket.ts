import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserBucket = {
  /** The name of the Amazon S3 bucket where the disk image is located. */
  s3Bucket?: string;
  /** The file name of the disk image. */
  s3Key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userBucketSchema: Schema<UserBucket> = s.object<UserBucket>(
  {
    s3Bucket: s.optional(s.string()),
    s3Key: s.optional(s.string()),
    _keysMap: {
      s3Bucket: "S3Bucket",
      s3Key: "S3Key",
    },
  },
  { additionalProperties: s.json() },
);
