import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase2DhGroupNumbersListValue = {
  /** The Diffie-Hellmann group number. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase2DhGroupNumbersListValueSchema: Schema<Phase2DhGroupNumbersListValue> =
  s.object<Phase2DhGroupNumbersListValue>(
    {
      value: s.optional(s.int()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
