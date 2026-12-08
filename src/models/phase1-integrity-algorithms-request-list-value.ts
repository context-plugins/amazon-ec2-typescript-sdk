import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase1IntegrityAlgorithmsRequestListValue = {
  /** The value for the integrity algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase1IntegrityAlgorithmsRequestListValueSchema: Schema<Phase1IntegrityAlgorithmsRequestListValue> =
  s.object<Phase1IntegrityAlgorithmsRequestListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
