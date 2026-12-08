import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyEbsDefaultKmsKeyIdResult = {
  /** The Amazon Resource Name (ARN) of the default KMS key for encryption by default. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyEbsDefaultKmsKeyIdResultSchema: Schema<ModifyEbsDefaultKmsKeyIdResult> =
  s.object<ModifyEbsDefaultKmsKeyIdResult>(
    {
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
