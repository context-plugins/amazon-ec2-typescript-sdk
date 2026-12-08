import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetFpgaImageAttributeResult = {
  /** Is true if the request succeeds, and an error otherwise. */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetFpgaImageAttributeResultSchema: Schema<ResetFpgaImageAttributeResult> =
  s.object<ResetFpgaImageAttributeResult>(
    {
      return: s.optional(s.boolean()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
