import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeClientVpnConnectionStatusSchema,
  type CodeClientVpnConnectionStatus,
} from "./code-client-vpn-connection-status.js";

export type ClientVpnConnectionStatus = {
  /** The state of the client connection. */
  code?: CodeClientVpnConnectionStatus;
  /** A message about the status of the client connection, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnConnectionStatusSchema: Schema<ClientVpnConnectionStatus> =
  s.object<ClientVpnConnectionStatus>(
    {
      code: s.optional(s.lazy(() => codeClientVpnConnectionStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
