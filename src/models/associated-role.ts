import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociatedRole = {
  /** The ARN of the associated IAM role. */
  associatedRoleArn?: string;
  /** The name of the Amazon S3 bucket in which the Amazon S3 object is stored. */
  certificateS3BucketName?: string;
  /**
   * The key of the Amazon S3 object where the certificate, certificate chain, and encrypted private
   * key bundle are stored. The object key is formatted as follows: role_arn/certificate_arn.
   */
  certificateS3ObjectKey?: string;
  /** The ID of the KMS key used to encrypt the private key. */
  encryptionKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedRoleSchema: Schema<AssociatedRole> = s.object<AssociatedRole>(
  {
    associatedRoleArn: s.optional(s.string()),
    certificateS3BucketName: s.optional(s.string()),
    certificateS3ObjectKey: s.optional(s.string()),
    encryptionKmsKeyId: s.optional(s.string()),
    _keysMap: {
      associatedRoleArn: "AssociatedRoleArn",
      certificateS3BucketName: "CertificateS3BucketName",
      certificateS3ObjectKey: "CertificateS3ObjectKey",
      encryptionKmsKeyId: "EncryptionKmsKeyId",
    },
  },
  { additionalProperties: s.json() },
);
