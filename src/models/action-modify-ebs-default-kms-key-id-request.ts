import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyEbsDefaultKmsKeyIdRequest = {
  /** @default "ModifyEbsDefaultKmsKeyId" */
  action?: "ModifyEbsDefaultKmsKeyId";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The identifier of the KMS key to use for Amazon EBS encryption. If this parameter is not
   * specified, your KMS key for Amazon EBS is used. If KmsKeyId is specified, the encrypted state
   * must be true. You can specify the KMS key using any of the following: Key ID. For example,
   * 1234abcd-12ab-34cd-56ef-1234567890ab. Key alias. For example, alias/ExampleAlias. Key ARN. For
   * example, arn:aws:kms:us-east-1:012345678910:key/1234abcd-12ab-34cd-56ef-1234567890ab. Alias
   * ARN. For example, arn:aws:kms:us-east-1:012345678910:alias/ExampleAlias. Amazon Web Services
   * authenticates the KMS key asynchronously. Ther
   */
  kmsKeyId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyEbsDefaultKmsKeyIdRequestSchema: Schema<ActionModifyEbsDefaultKmsKeyIdRequest> =
  s.object<ActionModifyEbsDefaultKmsKeyIdRequest>(
    {
      action: s.defaulted(s.literal("ModifyEbsDefaultKmsKeyId"), "ModifyEbsDefaultKmsKeyId"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      kmsKeyId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        kmsKeyId: "KmsKeyId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
