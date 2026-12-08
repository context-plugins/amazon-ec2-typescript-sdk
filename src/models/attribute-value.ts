import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeValue = {
  /** The attribute value. The value is case-sensitive. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueSchema: Schema<AttributeValue> = s.object<AttributeValue>(
  {
    value: s.optional(s.string()),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
