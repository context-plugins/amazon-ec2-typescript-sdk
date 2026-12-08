import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableImageDeregistrationProtectionResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  return?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableImageDeregistrationProtectionResultSchema: Schema<DisableImageDeregistrationProtectionResult> =
  s.object<DisableImageDeregistrationProtectionResult>(
    {
      return: s.optional(s.string()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
