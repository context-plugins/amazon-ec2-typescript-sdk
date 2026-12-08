import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AsnAuthorizationContext = {
  /** The authorization context's message. */
  message: string;
  /** The authorization context's signature. */
  signature: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asnAuthorizationContextSchema: Schema<AsnAuthorizationContext> =
  s.object<AsnAuthorizationContext>(
    {
      message: s.string(),
      signature: s.string(),
      _keysMap: {
        message: "Message",
        signature: "Signature",
      },
    },
    { additionalProperties: s.json() },
  );
