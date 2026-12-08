import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamCidrAuthorizationContext = {
  /** The plain-text authorization message for the prefix and account. */
  message?: string;
  /** The signed authorization message for the prefix and account. */
  signature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamCidrAuthorizationContextSchema: Schema<IpamCidrAuthorizationContext> =
  s.object<IpamCidrAuthorizationContext>(
    {
      message: s.optional(s.string()),
      signature: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        signature: "Signature",
      },
    },
    { additionalProperties: s.json() },
  );
