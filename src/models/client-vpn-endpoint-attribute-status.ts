import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ClientVpnEndpointAttributeStatus = {
  /** The status code. */
  code?: Code;
  /** The status message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnEndpointAttributeStatusSchema: Schema<ClientVpnEndpointAttributeStatus> =
  s.object<ClientVpnEndpointAttributeStatus>(
    {
      code: s.optional(s.lazy(() => codeSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
