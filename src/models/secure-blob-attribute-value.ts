import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecureBlobAttributeValue = {
  /** The attribute value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secureBlobAttributeValueSchema: Schema<SecureBlobAttributeValue> =
  s.object<SecureBlobAttributeValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
