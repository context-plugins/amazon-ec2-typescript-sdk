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
import { connectionLogOptionsSchema, type ConnectionLogOptions } from "./connection-log-options.js";
import { devicePostureOptionsSchema, type DevicePostureOptions } from "./device-posture-options.js";
import {
  dnsServersOptionsModifyStructureSchema,
  type DnsServersOptionsModifyStructure,
} from "./dns-servers-options-modify-structure.js";
import {
  selfServicePortalVariantQfajctSchema,
  type SelfServicePortalVariantQfajct,
} from "./self-service-portal-variant-qfajct.js";
import {
  transitGatewayConfigurationInputStructureSchema,
  type TransitGatewayConfigurationInputStructure,
} from "./transit-gateway-configuration-input-structure.js";

export type ActionModifyClientVpnEndpointRequest = {
  /** @default "ModifyClientVpnEndpoint" */
  action?: "ModifyClientVpnEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint to modify. */
  clientVpnEndpointId: string;
  /**
   * The ARN of the server certificate to be used. The server certificate must be provisioned in
   * Certificate Manager (ACM).
   */
  serverCertificateArn?: string;
  connectionLogOptions?: ConnectionLogOptions;
  dnsServers?: DnsServersOptionsModifyStructure;
  /**
   * The port number to assign to the Client VPN endpoint for TCP and UDP traffic. Valid Values: 443
   * | 1194 Default Value: 443
   */
  vpnPort?: number;
  /** A brief description of the Client VPN endpoint. */
  description?: string;
  /**
   * Indicates whether the VPN is split-tunnel. For information about split-tunnel VPN endpoints,
   * see Split-tunnel Client VPN endpoint in the Client VPN Administrator Guide.
   */
  splitTunnel?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of one or more security groups to apply to the target network. */
  securityGroupIds?: string[];
  /** The ID of the VPC to associate with the Client VPN endpoint. */
  vpcId?: string;
  /** Specify whether to enable the self-service portal for the Client VPN endpoint. */
  selfServicePortal?: SelfServicePortalVariantQfajct;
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
   * sessionTimeoutHours is reached. If true, users are prompted to reconnect client VPN. If false,
   * client VPN attempts to reconnect automatically. The default value is true.
   */
  disconnectOnSessionTimeout?: boolean;
  transitGatewayConfiguration?: TransitGatewayConfigurationInputStructure;
  devicePostureOptions?: DevicePostureOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyClientVpnEndpointRequestSchema: Schema<ActionModifyClientVpnEndpointRequest> =
  s.object<ActionModifyClientVpnEndpointRequest>(
    {
      action: s.defaulted(s.literal("ModifyClientVpnEndpoint"), "ModifyClientVpnEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      serverCertificateArn: s.optional(s.string()),
      connectionLogOptions: s.optional(s.lazy(() => connectionLogOptionsSchema)),
      dnsServers: s.optional(s.lazy(() => dnsServersOptionsModifyStructureSchema)),
      vpnPort: s.optional(s.int()),
      description: s.optional(s.string()),
      splitTunnel: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      securityGroupIds: s.optional(s.array(s.string())),
      vpcId: s.optional(s.string()),
      selfServicePortal: s.optional(s.lazy(() => selfServicePortalVariantQfajctSchema)),
      clientConnectOptions: s.optional(s.lazy(() => clientConnectOptionsSchema)),
      sessionTimeoutHours: s.optional(s.int()),
      clientLoginBannerOptions: s.optional(s.lazy(() => clientLoginBannerOptionsSchema)),
      clientRouteEnforcementOptions: s.optional(s.lazy(() => clientRouteEnforcementOptionsSchema)),
      disconnectOnSessionTimeout: s.optional(s.boolean()),
      transitGatewayConfiguration: s.optional(s.lazy(() => transitGatewayConfigurationInputStructureSchema)),
      devicePostureOptions: s.optional(s.lazy(() => devicePostureOptionsSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        serverCertificateArn: "ServerCertificateArn",
        connectionLogOptions: "ConnectionLogOptions",
        dnsServers: "DnsServers",
        vpnPort: "VpnPort",
        description: "Description",
        splitTunnel: "SplitTunnel",
        dryRun: "DryRun",
        securityGroupIds: "SecurityGroupIds",
        vpcId: "VpcId",
        selfServicePortal: "SelfServicePortal",
        clientConnectOptions: "ClientConnectOptions",
        sessionTimeoutHours: "SessionTimeoutHours",
        clientLoginBannerOptions: "ClientLoginBannerOptions",
        clientRouteEnforcementOptions: "ClientRouteEnforcementOptions",
        disconnectOnSessionTimeout: "DisconnectOnSessionTimeout",
        transitGatewayConfiguration: "TransitGatewayConfiguration",
        devicePostureOptions: "DevicePostureOptions",
      },
    },
    { additionalProperties: s.json() },
  );
