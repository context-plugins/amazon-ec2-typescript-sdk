import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LastError = {
  /** The error message for the VPC endpoint error. */
  message?: string;
  /** The error code for the VPC endpoint error. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastErrorSchema: Schema<LastError> = s.object<LastError>(
  {
    message: s.optional(s.string()),
    code: s.optional(s.string()),
    _keysMap: {
      message: "Message",
      code: "Code",
    },
  },
  { additionalProperties: s.json() },
);
