import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "./validation-error.js";

export type ValidationWarning = {
  /** The error codes and error messages. */
  errors?: ValidationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationWarningSchema: Schema<ValidationWarning> = s.object<ValidationWarning>(
  {
    errors: s.optional(s.array(s.lazy(() => validationErrorSchema))),
    _keysMap: {
      errors: "Errors",
    },
  },
  { additionalProperties: s.json() },
);
