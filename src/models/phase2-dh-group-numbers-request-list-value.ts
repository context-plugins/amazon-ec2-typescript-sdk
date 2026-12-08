import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase2DhGroupNumbersRequestListValue = {
  /** The Diffie-Hellmann group number. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase2DhGroupNumbersRequestListValueSchema: Schema<Phase2DhGroupNumbersRequestListValue> =
  s.object<Phase2DhGroupNumbersRequestListValue>(
    {
      value: s.optional(s.int()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
