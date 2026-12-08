import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  terminateConnectionStatusSchema,
  type TerminateConnectionStatus,
} from "./terminate-connection-status.js";

export type TerminateClientVpnConnectionsResult = {
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId?: string;
  /** The user who established the terminated client connections. */
  username?: string;
  /** The current state of the client connections. */
  connectionStatuses?: TerminateConnectionStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateClientVpnConnectionsResultSchema: Schema<TerminateClientVpnConnectionsResult> =
  s.object<TerminateClientVpnConnectionsResult>(
    {
      clientVpnEndpointId: s.optional(s.string()),
      username: s.optional(s.string()),
      connectionStatuses: s.optional(s.array(s.lazy(() => terminateConnectionStatusSchema))),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        username: "Username",
        connectionStatuses: "ConnectionStatuses",
      },
    },
    { additionalProperties: s.json() },
  );
