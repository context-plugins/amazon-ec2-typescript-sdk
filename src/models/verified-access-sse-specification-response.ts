import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessSseSpecificationResponse = {
  /**
   * Indicates whether customer managed KMS keys are in use for server side encryption. Valid
   * values: True | False
   */
  customerManagedKeyEnabled?: boolean;
  /** The ARN of the KMS key. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessSseSpecificationResponseSchema: Schema<VerifiedAccessSseSpecificationResponse> =
  s.object<VerifiedAccessSseSpecificationResponse>(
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
