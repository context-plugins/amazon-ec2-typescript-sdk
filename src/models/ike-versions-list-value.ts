import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IkeVersionsListValue = {
  /** The IKE version. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ikeVersionsListValueSchema: Schema<IkeVersionsListValue> = s.object<IkeVersionsListValue>(
  {
    value: s.optional(s.string()),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
