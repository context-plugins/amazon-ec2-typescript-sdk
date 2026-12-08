import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase2EncryptionAlgorithmsListValue = {
  /** The encryption algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase2EncryptionAlgorithmsListValueSchema: Schema<Phase2EncryptionAlgorithmsListValue> =
  s.object<Phase2EncryptionAlgorithmsListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
