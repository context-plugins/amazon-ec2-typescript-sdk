import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientVpnConnectionStatusSchema,
  type ClientVpnConnectionStatus,
} from "./client-vpn-connection-status.js";

export type ClientVpnConnection = {
  /** The ID of the Client VPN endpoint to which the client is connected. */
  clientVpnEndpointId?: string;
  /** The current date and time. */
  timestamp?: string;
  /** The ID of the client connection. */
  connectionId?: string;
  /**
   * The username of the client who established the client connection. This information is only
   * provided if Active Directory client authentication is used.
   */
  username?: string;
  /** The date and time the client connection was established. */
  connectionEstablishedTime?: string;
  /** The number of bytes sent by the client. */
  ingressBytes?: string;
  /** The number of bytes received by the client. */
  egressBytes?: string;
  /** The number of packets sent by the client. */
  ingressPackets?: string;
  /** The number of packets received by the client. */
  egressPackets?: string;
  /** The IP address of the client. */
  clientIp?: string;
  /**
   * The IPv6 address assigned to the client connection when using a dual-stack Client VPN endpoint.
   * This field is only populated when the endpoint is configured for dual-stack addressing, and the
   * client is using IPv6 for connectivity.
   */
  clientIpv6Address?: string;
  /**
   * The common name associated with the client. This is either the name of the client certificate,
   * or the Active Directory user name.
   */
  commonName?: string;
  status?: ClientVpnConnectionStatus;
  /** The date and time the client connection was terminated. */
  connectionEndTime?: string;
  /** The statuses returned by the client connect handler for posture compliance, if applicable. */
  postureComplianceStatuses?: string[];
  /**
   * The date and time the authorization policy was last evaluated for the client connection, if
   * applicable.
   */
  authorizationPolicyLastEvaluatedTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnConnectionSchema: Schema<ClientVpnConnection> = s.object<ClientVpnConnection>(
  {
    clientVpnEndpointId: s.optional(s.string()),
    timestamp: s.optional(s.string()),
    connectionId: s.optional(s.string()),
    username: s.optional(s.string()),
    connectionEstablishedTime: s.optional(s.string()),
    ingressBytes: s.optional(s.string()),
    egressBytes: s.optional(s.string()),
    ingressPackets: s.optional(s.string()),
    egressPackets: s.optional(s.string()),
    clientIp: s.optional(s.string()),
    clientIpv6Address: s.optional(s.string()),
    commonName: s.optional(s.string()),
    status: s.optional(s.lazy(() => clientVpnConnectionStatusSchema)),
    connectionEndTime: s.optional(s.string()),
    postureComplianceStatuses: s.optional(s.array(s.string())),
    authorizationPolicyLastEvaluatedTime: s.optional(s.string()),
    _keysMap: {
      clientVpnEndpointId: "ClientVpnEndpointId",
      timestamp: "Timestamp",
      connectionId: "ConnectionId",
      username: "Username",
      connectionEstablishedTime: "ConnectionEstablishedTime",
      ingressBytes: "IngressBytes",
      egressBytes: "EgressBytes",
      ingressPackets: "IngressPackets",
      egressPackets: "EgressPackets",
      clientIp: "ClientIp",
      clientIpv6Address: "ClientIpv6Address",
      commonName: "CommonName",
      status: "Status",
      connectionEndTime: "ConnectionEndTime",
      postureComplianceStatuses: "PostureComplianceStatuses",
      authorizationPolicyLastEvaluatedTime: "AuthorizationPolicyLastEvaluatedTime",
    },
  },
  { additionalProperties: s.json() },
);
