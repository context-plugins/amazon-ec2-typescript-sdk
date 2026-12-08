import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportTaskS3LocationRequest = {
  /** The destination Amazon S3 bucket. */
  s3Bucket: string;
  /** The prefix (logical hierarchy) in the bucket. */
  s3Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskS3LocationRequestSchema: Schema<ExportTaskS3LocationRequest> =
  s.object<ExportTaskS3LocationRequest>(
    {
      s3Bucket: s.string(),
      s3Prefix: s.optional(s.string()),
      _keysMap: {
        s3Bucket: "S3Bucket",
        s3Prefix: "S3Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
