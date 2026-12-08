import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase1IntegrityAlgorithmsListValue = {
  /** The value for the integrity algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase1IntegrityAlgorithmsListValueSchema: Schema<Phase1IntegrityAlgorithmsListValue> =
  s.object<Phase1IntegrityAlgorithmsListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
