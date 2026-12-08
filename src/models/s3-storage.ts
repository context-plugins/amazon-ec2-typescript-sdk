import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Storage = {
  /**
   * The access key ID of the owner of the bucket. Before you specify a value for your access key
   * ID, review and follow the guidance in Best Practices for Amazon Web Services accounts in the
   * Account ManagementReference Guide.
   */
  awsAccessKeyId?: string;
  /**
   * The bucket in which to store the AMI. You can specify a bucket that you already own or a new
   * bucket that Amazon EC2 creates on your behalf. If you specify a bucket that belongs to someone
   * else, Amazon EC2 returns an error.
   */
  bucket?: string;
  /** The beginning of the file name of the AMI. */
  prefix?: string;
  /**
   * An Amazon S3 upload policy that gives Amazon EC2 permission to upload items into Amazon S3 on
   * your behalf.
   */
  uploadPolicy?: string;
  /** The signature of the JSON document. */
  uploadPolicySignature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3StorageSchema: Schema<S3Storage> = s.object<S3Storage>(
  {
    awsAccessKeyId: s.optional(s.string()),
    bucket: s.optional(s.string()),
    prefix: s.optional(s.string()),
    uploadPolicy: s.optional(s.string()),
    uploadPolicySignature: s.optional(s.string()),
    _keysMap: {
      awsAccessKeyId: "AWSAccessKeyId",
      bucket: "Bucket",
      prefix: "Prefix",
      uploadPolicy: "UploadPolicy",
      uploadPolicySignature: "UploadPolicySignature",
    },
  },
  { additionalProperties: s.json() },
);
