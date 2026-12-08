import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessSseSpecificationRequest = {
  /**
   * Enable or disable the use of customer managed KMS keys for server side encryption. Valid
   * values: True | False
   */
  customerManagedKeyEnabled?: boolean;
  /** The ARN of the KMS key. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessSseSpecificationRequestSchema: Schema<VerifiedAccessSseSpecificationRequest> =
  s.object<VerifiedAccessSseSpecificationRequest>(
    {
      customerManagedKeyEnabled: s.optional(s.boolean()),
      kmsKeyArn: s.optional(s.string()),
      _keysMap: {
        customerManagedKeyEnabled: "CustomerManagedKeyEnabled",
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
