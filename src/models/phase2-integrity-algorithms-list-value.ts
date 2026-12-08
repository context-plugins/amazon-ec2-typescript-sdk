import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase2IntegrityAlgorithmsListValue = {
  /** The integrity algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase2IntegrityAlgorithmsListValueSchema: Schema<Phase2IntegrityAlgorithmsListValue> =
  s.object<Phase2IntegrityAlgorithmsListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
