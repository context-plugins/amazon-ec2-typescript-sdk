import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessLogS3DestinationOptions = {
  /** Indicates whether logging is enabled. */
  enabled: boolean;
  /** The bucket name. */
  bucketName?: string;
  /** The bucket prefix. */
  prefix?: string;
  /** The ID of the Amazon Web Services account that owns the Amazon S3 bucket. */
  bucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogS3DestinationOptionsSchema: Schema<VerifiedAccessLogS3DestinationOptions> =
  s.object<VerifiedAccessLogS3DestinationOptions>(
    {
      enabled: s.boolean(),
      bucketName: s.optional(s.string()),
      prefix: s.optional(s.string()),
      bucketOwner: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        bucketName: "BucketName",
        prefix: "Prefix",
        bucketOwner: "BucketOwner",
      },
    },
    { additionalProperties: s.json() },
  );
