import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IkeVersionsRequestListValue = {
  /** The IKE version. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ikeVersionsRequestListValueSchema: Schema<IkeVersionsRequestListValue> =
  s.object<IkeVersionsRequestListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
