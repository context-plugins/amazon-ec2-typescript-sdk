import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associatedTargetNetworkSchema, type AssociatedTargetNetwork } from "./associated-target-network.js";
import {
  clientConnectResponseOptionsSchema,
  type ClientConnectResponseOptions,
} from "./client-connect-response-options.js";
import {
  clientLoginBannerResponseOptionsSchema,
  type ClientLoginBannerResponseOptions,
} from "./client-login-banner-response-options.js";
import {
  clientRouteEnforcementResponseOptionsSchema,
  type ClientRouteEnforcementResponseOptions,
} from "./client-route-enforcement-response-options.js";
import { clientVpnAuthenticationSchema, type ClientVpnAuthentication } from "./client-vpn-authentication.js";
import { clientVpnEndpointStatusSchema, type ClientVpnEndpointStatus } from "./client-vpn-endpoint-status.js";
import {
  connectionLogResponseOptionsSchema,
  type ConnectionLogResponseOptions,
} from "./connection-log-response-options.js";
import {
  devicePostureResponseOptionsSchema,
  type DevicePostureResponseOptions,
} from "./device-posture-response-options.js";
import { endpointIpAddressTypeSchema, type EndpointIpAddressType } from "./endpoint-ip-address-type.js";
import { tagSchema, type Tag } from "./tag.js";
import { trafficIpAddressTypeSchema, type TrafficIpAddressType } from "./traffic-ip-address-type.js";
import {
  transitGatewayConfigurationDescribeEndpointStructureSchema,
  type TransitGatewayConfigurationDescribeEndpointStructure,
} from "./transit-gateway-configuration-describe-endpoint-structure.js";
import { transportProtocolSchema, type TransportProtocol } from "./transport-protocol.js";
import { vpnProtocolSchema, type VpnProtocol } from "./vpn-protocol.js";

export type ClientVpnEndpoint = {
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId?: string;
  /** A brief description of the endpoint. */
  description?: string;
  status?: ClientVpnEndpointStatus;
  /** The date and time the Client VPN endpoint was created. */
  creationTime?: string;
  /** The date and time the Client VPN endpoint was deleted, if applicable. */
  deletionTime?: string;
  /** The DNS name to be used by clients when connecting to the Client VPN endpoint. */
  dnsName?: string;
  /** The IPv4 address range, in CIDR notation, from which client IP addresses are assigned. */
  clientCidrBlock?: string;
  /** Information about the DNS servers to be used for DNS resolution. */
  dnsServers?: string[];
  /**
   * Indicates whether split-tunnel is enabled in the Client VPN endpoint. For information about
   * split-tunnel VPN endpoints, see Split-Tunnel Client VPN endpoint in the Client VPN
   * Administrator Guide.
   */
  splitTunnel?: boolean;
  /** The protocol used by the VPN session. */
  vpnProtocol?: VpnProtocol;
  /** The transport protocol used by the Client VPN endpoint. */
  transportProtocol?: TransportProtocol;
  /** The port number for the Client VPN endpoint. */
  vpnPort?: number;
  /** Information about the associated target networks. A target network is a subnet in a VPC. */
  associatedTargetNetworks?: AssociatedTargetNetwork[];
  /** The ARN of the server certificate. */
  serverCertificateArn?: string;
  /** Information about the authentication method used by the Client VPN endpoint. */
  authenticationOptions?: ClientVpnAuthentication[];
  connectionLogOptions?: ConnectionLogResponseOptions;
  /** Any tags assigned to the Client VPN endpoint. */
  tags?: Tag[];
  /** The IDs of the security groups for the target network. */
  securityGroupIds?: string[];
  /** The ID of the VPC. */
  vpcId?: string;
  /** The URL of the self-service portal. */
  selfServicePortalUrl?: string;
  clientConnectOptions?: ClientConnectResponseOptions;
  /**
   * The maximum VPN session duration time in hours. Valid values: 8 | 10 | 12 | 24 Default value:
   * 24
   */
  sessionTimeoutHours?: number;
  clientLoginBannerOptions?: ClientLoginBannerResponseOptions;
  clientRouteEnforcementOptions?: ClientRouteEnforcementResponseOptions;
  /**
   * Indicates whether the client VPN session is disconnected after the maximum sessionTimeoutHours
   * is reached. If true, users are prompted to reconnect client VPN. If false, client VPN attempts
   * to reconnect automatically. The default value is true.
   */
  disconnectOnSessionTimeout?: boolean;
  /**
   * The IP address type of the Client VPN endpoint. Possible values are ipv4 for IPv4 addressing
   * only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6 addressing.
   */
  endpointIpAddressType?: EndpointIpAddressType;
  /**
   * The IP address type of the Client VPN endpoint. Possible values are either ipv4 for IPv4
   * addressing only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6
   * addressing.
   */
  trafficIpAddressType?: TrafficIpAddressType;
  transitGatewayConfiguration?: TransitGatewayConfigurationDescribeEndpointStructure;
  devicePostureOptions?: DevicePostureResponseOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnEndpointSchema: Schema<ClientVpnEndpoint> = s.object<ClientVpnEndpoint>(
  {
    clientVpnEndpointId: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => clientVpnEndpointStatusSchema)),
    creationTime: s.optional(s.string()),
    deletionTime: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    clientCidrBlock: s.optional(s.string()),
    dnsServers: s.optional(s.array(s.string())),
    splitTunnel: s.optional(s.boolean()),
    vpnProtocol: s.optional(s.lazy(() => vpnProtocolSchema)),
    transportProtocol: s.optional(s.lazy(() => transportProtocolSchema)),
    vpnPort: s.optional(s.int()),
    associatedTargetNetworks: s.optional(s.array(s.lazy(() => associatedTargetNetworkSchema))),
    serverCertificateArn: s.optional(s.string()),
    authenticationOptions: s.optional(s.array(s.lazy(() => clientVpnAuthenticationSchema))),
    connectionLogOptions: s.optional(s.lazy(() => connectionLogResponseOptionsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    securityGroupIds: s.optional(s.array(s.string())),
    vpcId: s.optional(s.string()),
    selfServicePortalUrl: s.optional(s.string()),
    clientConnectOptions: s.optional(s.lazy(() => clientConnectResponseOptionsSchema)),
    sessionTimeoutHours: s.optional(s.int()),
    clientLoginBannerOptions: s.optional(s.lazy(() => clientLoginBannerResponseOptionsSchema)),
    clientRouteEnforcementOptions: s.optional(s.lazy(() => clientRouteEnforcementResponseOptionsSchema)),
    disconnectOnSessionTimeout: s.optional(s.boolean()),
    endpointIpAddressType: s.optional(s.lazy(() => endpointIpAddressTypeSchema)),
    trafficIpAddressType: s.optional(s.lazy(() => trafficIpAddressTypeSchema)),
    transitGatewayConfiguration: s.optional(
      s.lazy(() => transitGatewayConfigurationDescribeEndpointStructureSchema),
    ),
    devicePostureOptions: s.optional(s.lazy(() => devicePostureResponseOptionsSchema)),
    _keysMap: {
      clientVpnEndpointId: "ClientVpnEndpointId",
      description: "Description",
      status: "Status",
      creationTime: "CreationTime",
      deletionTime: "DeletionTime",
      dnsName: "DnsName",
      clientCidrBlock: "ClientCidrBlock",
      dnsServers: "DnsServers",
      splitTunnel: "SplitTunnel",
      vpnProtocol: "VpnProtocol",
      transportProtocol: "TransportProtocol",
      vpnPort: "VpnPort",
      associatedTargetNetworks: "AssociatedTargetNetworks",
      serverCertificateArn: "ServerCertificateArn",
      authenticationOptions: "AuthenticationOptions",
      connectionLogOptions: "ConnectionLogOptions",
      tags: "Tags",
      securityGroupIds: "SecurityGroupIds",
      vpcId: "VpcId",
      selfServicePortalUrl: "SelfServicePortalUrl",
      clientConnectOptions: "ClientConnectOptions",
      sessionTimeoutHours: "SessionTimeoutHours",
      clientLoginBannerOptions: "ClientLoginBannerOptions",
      clientRouteEnforcementOptions: "ClientRouteEnforcementOptions",
      disconnectOnSessionTimeout: "DisconnectOnSessionTimeout",
      endpointIpAddressType: "EndpointIpAddressType",
      trafficIpAddressType: "TrafficIpAddressType",
      transitGatewayConfiguration: "TransitGatewayConfiguration",
      devicePostureOptions: "DevicePostureOptions",
    },
  },
  { additionalProperties: s.json() },
);
