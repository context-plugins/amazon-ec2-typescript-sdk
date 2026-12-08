import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateEnclaveCertificateIamRoleResult = {
  /** The name of the Amazon S3 bucket to which the certificate was uploaded. */
  certificateS3BucketName?: string;
  /**
   * The Amazon S3 object key where the certificate, certificate chain, and encrypted private key
   * bundle are stored. The object key is formatted as follows: role_arn/certificate_arn.
   */
  certificateS3ObjectKey?: string;
  /** The ID of the KMS key used to encrypt the private key of the certificate. */
  encryptionKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateEnclaveCertificateIamRoleResultSchema: Schema<AssociateEnclaveCertificateIamRoleResult> =
  s.object<AssociateEnclaveCertificateIamRoleResult>(
    {
      certificateS3BucketName: s.optional(s.string()),
      certificateS3ObjectKey: s.optional(s.string()),
      encryptionKmsKeyId: s.optional(s.string()),
      _keysMap: {
        certificateS3BucketName: "CertificateS3BucketName",
        certificateS3ObjectKey: "CertificateS3ObjectKey",
        encryptionKmsKeyId: "EncryptionKmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
