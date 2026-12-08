import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountAttributeValue = {
  /** The value of the attribute. */
  attributeValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAttributeValueSchema: Schema<AccountAttributeValue> = s.object<AccountAttributeValue>(
  {
    attributeValue: s.optional(s.string()),
    _keysMap: {
      attributeValue: "AttributeValue",
    },
  },
  { additionalProperties: s.json() },
);
