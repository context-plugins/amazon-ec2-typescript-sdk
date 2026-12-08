import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase1EncryptionAlgorithmsListValue = {
  /** The value for the encryption algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase1EncryptionAlgorithmsListValueSchema: Schema<Phase1EncryptionAlgorithmsListValue> =
  s.object<Phase1EncryptionAlgorithmsListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
