import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeBooleanValue = {
  /** The attribute value. The valid values are true or false. */
  value?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeBooleanValueSchema: Schema<AttributeBooleanValue> = s.object<AttributeBooleanValue>(
  {
    value: s.optional(s.boolean()),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
