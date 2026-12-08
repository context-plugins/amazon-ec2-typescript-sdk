import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Phase2IntegrityAlgorithmsRequestListValue = {
  /** The integrity algorithm. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phase2IntegrityAlgorithmsRequestListValueSchema: Schema<Phase2IntegrityAlgorithmsRequestListValue> =
  s.object<Phase2IntegrityAlgorithmsRequestListValue>(
    {
      value: s.optional(s.string()),
      _keysMap: {
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
