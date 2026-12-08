import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase1DhGroupNumbersListValue = {
  /** The Diffie-Hellmann group number. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase1DhGroupNumbersListValueSchema: Schema<Phase1DhGroupNumbersListValue> =
  s.object<Phase1DhGroupNumbersListValue>(
    {
      value: s.optional(s.int()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
