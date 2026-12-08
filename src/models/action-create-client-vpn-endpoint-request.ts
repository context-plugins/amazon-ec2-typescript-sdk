import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientConnectOptionsSchema, type ClientConnectOptions } from "./client-connect-options.js";
import {
  clientLoginBannerOptionsSchema,
  type ClientLoginBannerOptions,
} from "./client-login-banner-options.js";
import {
  clientRouteEnforcementOptionsSchema,
  type ClientRouteEnforcementOptions,
} from "./client-route-enforcement-options.js";
import {
  clientVpnAuthenticationRequestSchema,
  type ClientVpnAuthenticationRequest,
} from "./client-vpn-authentication-request.js";
import { connectionLogOptionsSchema, type ConnectionLogOptions } from "./connection-log-options.js";
import { devicePostureOptionsSchema, type DevicePostureOptions } from "./device-posture-options.js";
import {
  endpointIpAddressTypeVariantCrqellSchema,
  type EndpointIpAddressTypeVariantCrqell,
} from "./endpoint-ip-address-type-variant-crqell.js";
import { selfServicePortalSchema, type SelfServicePortal } from "./self-service-portal.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  trafficIpAddressTypeVariantNcrhjmSchema,
  type TrafficIpAddressTypeVariantNcrhjm,
} from "./traffic-ip-address-type-variant-ncrhjm.js";
import {
  transitGatewayConfigurationInputStructureSchema,
  type TransitGatewayConfigurationInputStructure,
} from "./transit-gateway-configuration-input-structure.js";
import {
  transportProtocolVariantYsdnvuSchema,
  type TransportProtocolVariantYsdnvu,
} from "./transport-protocol-variant-ysdnvu.js";

export type ActionCreateClientVpnEndpointRequest = {
  /** @default "CreateClientVpnEndpoint" */
  action?: "CreateClientVpnEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IPv4 address range, in CIDR notation, from which to assign client IP addresses. The address
   * range cannot overlap with the local CIDR of the VPC in which the associated subnet is located,
   * or the routes that you add manually. The address range cannot be changed after the Client VPN
   * endpoint has been created. Client CIDR range must have a size of at least /22 and must not be
   * greater than /12.
   */
  clientCidrBlock?: string;
  /**
   * The ARN of the server certificate. For more information, see the Certificate Manager User
   * Guide.
   */
  serverCertificateArn: string;
  /** Information about the authentication method to be used to authenticate clients. */
  authenticationOptions: ClientVpnAuthenticationRequest[];
  connectionLogOptions: ConnectionLogOptions;
  /**
   * Information about the DNS servers to be used for DNS resolution. A Client VPN endpoint can have
   * up to two DNS servers. If no DNS server is specified, the DNS address configured on the device
   * is used for the DNS server.
   */
  dnsServers?: string[];
  /** The transport protocol to be used by the VPN session. Default value: udp */
  transportProtocol?: TransportProtocolVariantYsdnvu;
  /**
   * The port number to assign to the Client VPN endpoint for TCP and UDP traffic. Valid Values: 443
   * | 1194 Default Value: 443
   */
  vpnPort?: number;
  /** A brief description of the Client VPN endpoint. */
  description?: string;
  /**
   * Indicates whether split-tunnel is enabled on the Client VPN endpoint. By default, split-tunnel
   * on a VPN endpoint is disabled. For information about split-tunnel VPN endpoints, see
   * Split-tunnel Client VPN endpoint in the Client VPN Administrator Guide.
   */
  splitTunnel?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The tags to apply to the Client VPN endpoint during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * The IDs of one or more security groups to apply to the target network. You must also specify
   * the ID of the VPC that contains the security groups.
   */
  securityGroupIds?: string[];
  /**
   * The ID of the VPC to associate with the Client VPN endpoint. If no security group IDs are
   * specified in the request, the default security group for the VPC is applied.
   */
  vpcId?: string;
  /**
   * Specify whether to enable the self-service portal for the Client VPN endpoint. Default Value:
   * enabled
   */
  selfServicePortal?: SelfServicePortal;
  clientConnectOptions?: ClientConnectOptions;
  /**
   * The maximum VPN session duration time in hours. Valid values: 8 | 10 | 12 | 24 Default value:
   * 24
   */
  sessionTimeoutHours?: number;
  clientLoginBannerOptions?: ClientLoginBannerOptions;
  clientRouteEnforcementOptions?: ClientRouteEnforcementOptions;
  /**
   * Indicates whether the client VPN session is disconnected after the maximum timeout specified in
   * SessionTimeoutHours is reached. If true, users are prompted to reconnect client VPN. If false,
   * client VPN attempts to reconnect automatically. The default value is true.
   */
  disconnectOnSessionTimeout?: boolean;
  /**
   * The IP address type for the Client VPN endpoint. Valid values are ipv4 (default) for IPv4
   * addressing only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6
   * addressing. When set to dual-stack, clients can connect to the endpoint using either IPv4 or
   * IPv6 addresses..
   */
  endpointIpAddressType?: EndpointIpAddressTypeVariantCrqell;
  /**
   * The IP address type for traffic within the Client VPN tunnel. Valid values are ipv4 (default)
   * for IPv4 traffic only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6
   * traffic. When set to dual-stack, clients can access both IPv4 and IPv6 resources through the
   * VPN .
   */
  trafficIpAddressType?: TrafficIpAddressTypeVariantNcrhjm;
  transitGatewayConfiguration?: TransitGatewayConfigurationInputStructure;
  devicePostureOptions?: DevicePostureOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateClientVpnEndpointRequestSchema: Schema<ActionCreateClientVpnEndpointRequest> =
  s.object<ActionCreateClientVpnEndpointRequest>(
    {
      action: s.defaulted(s.literal("CreateClientVpnEndpoint"), "CreateClientVpnEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientCidrBlock: s.optional(s.string()),
      serverCertificateArn: s.string(),
      authenticationOptions: s.array(s.lazy(() => clientVpnAuthenticationRequestSchema)),
      connectionLogOptions: connectionLogOptionsSchema,
      dnsServers: s.optional(s.array(s.string())),
      transportProtocol: s.optional(s.lazy(() => transportProtocolVariantYsdnvuSchema)),
      vpnPort: s.optional(s.int()),
      description: s.optional(s.string()),
      splitTunnel: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      securityGroupIds: s.optional(s.array(s.string())),
      vpcId: s.optional(s.string()),
      selfServicePortal: s.optional(s.lazy(() => selfServicePortalSchema)),
      clientConnectOptions: s.optional(s.lazy(() => clientConnectOptionsSchema)),
      sessionTimeoutHours: s.optional(s.int()),
      clientLoginBannerOptions: s.optional(s.lazy(() => clientLoginBannerOptionsSchema)),
      clientRouteEnforcementOptions: s.optional(s.lazy(() => clientRouteEnforcementOptionsSchema)),
      disconnectOnSessionTimeout: s.optional(s.boolean()),
      endpointIpAddressType: s.optional(s.lazy(() => endpointIpAddressTypeVariantCrqellSchema)),
      trafficIpAddressType: s.optional(s.lazy(() => trafficIpAddressTypeVariantNcrhjmSchema)),
      transitGatewayConfiguration: s.optional(s.lazy(() => transitGatewayConfigurationInputStructureSchema)),
      devicePostureOptions: s.optional(s.lazy(() => devicePostureOptionsSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientCidrBlock: "ClientCidrBlock",
        serverCertificateArn: "ServerCertificateArn",
        authenticationOptions: "AuthenticationOptions",
        connectionLogOptions: "ConnectionLogOptions",
        dnsServers: "DnsServers",
        transportProtocol: "TransportProtocol",
        vpnPort: "VpnPort",
        description: "Description",
        splitTunnel: "SplitTunnel",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
        securityGroupIds: "SecurityGroupIds",
        vpcId: "VpcId",
        selfServicePortal: "SelfServicePortal",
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
