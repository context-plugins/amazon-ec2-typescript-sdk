import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationError = {
  /**
   * The error code that indicates why the parameter or parameter combination is not valid. For more
   * information about error codes, see Error codes.
   */
  code?: string;
  /**
   * The error message that describes why the parameter or parameter combination is not valid. For
   * more information about error messages, see Error codes.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationErrorSchema: Schema<ValidationError> = s.object<ValidationError>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
