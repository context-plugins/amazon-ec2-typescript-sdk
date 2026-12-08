import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetEbsDefaultKmsKeyIdResult = {
  /** The Amazon Resource Name (ARN) of the default KMS key for EBS encryption by default. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetEbsDefaultKmsKeyIdResultSchema: Schema<ResetEbsDefaultKmsKeyIdResult> =
  s.object<ResetEbsDefaultKmsKeyIdResult>(
    {
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
