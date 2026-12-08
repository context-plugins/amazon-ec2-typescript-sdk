import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CidrAuthorizationContext = {
  /** The plain-text authorization message for the prefix and account. */
  message: string;
  /** The signed authorization message for the prefix and account. */
  signature: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cidrAuthorizationContextSchema: Schema<CidrAuthorizationContext> =
  s.object<CidrAuthorizationContext>(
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
