import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase2EncryptionAlgorithmsRequestListValue = {
  /** The encryption algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase2EncryptionAlgorithmsRequestListValueSchema: Schema<Phase2EncryptionAlgorithmsRequestListValue> =
  s.object<Phase2EncryptionAlgorithmsRequestListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
