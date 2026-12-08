import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTerminateClientVpnConnectionsRequest = {
  /** @default "TerminateClientVpnConnections" */
  action?: "TerminateClientVpnConnections";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint to which the client is connected. */
  clientVpnEndpointId: string;
  /** The ID of the client connection to be terminated. */
  connectionId?: string;
  /**
   * The name of the user who initiated the connection. Use this option to terminate all active
   * connections for the specified user. This option can only be used if the user has established up
   * to five connections.
   */
  username?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTerminateClientVpnConnectionsRequestSchema: Schema<ActionTerminateClientVpnConnectionsRequest> =
  s.object<ActionTerminateClientVpnConnectionsRequest>(
    {
      action: s.defaulted(s.literal("TerminateClientVpnConnections"), "TerminateClientVpnConnections"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      connectionId: s.optional(s.string()),
      username: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        connectionId: "ConnectionId",
        username: "Username",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
