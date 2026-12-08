import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientVpnConnectionStatusSchema,
  type ClientVpnConnectionStatus,
} from "./client-vpn-connection-status.js";

export type TerminateConnectionStatus = {
  /** The ID of the client connection. */
  connectionId?: string;
  previousStatus?: ClientVpnConnectionStatus;
  currentStatus?: ClientVpnConnectionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateConnectionStatusSchema: Schema<TerminateConnectionStatus> =
  s.object<TerminateConnectionStatus>(
    {
      connectionId: s.optional(s.string()),
      previousStatus: s.optional(s.lazy(() => clientVpnConnectionStatusSchema)),
      currentStatus: s.optional(s.lazy(() => clientVpnConnectionStatusSchema)),
      _keysMap: {
        connectionId: "ConnectionId",
        previousStatus: "PreviousStatus",
        currentStatus: "CurrentStatus",
      },
    },
    { additionalProperties: s.json() },
  );
