import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tunnelBandwidthVpnConnectionOptionsSchema,
  type TunnelBandwidthVpnConnectionOptions,
} from "./tunnel-bandwidth-vpn-connection-options.js";
import {
  tunnelInsideIpVersionVpnConnectionOptionsSchema,
  type TunnelInsideIpVersionVpnConnectionOptions,
} from "./tunnel-inside-ip-version-vpn-connection-options.js";
import { tunnelOptionSchema, type TunnelOption } from "./tunnel-option.js";

export type VpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApi = {
  /** Indicates whether acceleration is enabled for the VPN connection. */
  enableAcceleration?: boolean;
  /**
   * Indicates whether the VPN connection uses static routes only. Static routes must be used for
   * devices that don't support BGP.
   */
  staticRoutesOnly?: boolean;
  /** The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection. */
  localIpv4NetworkCidr?: string;
  /** The IPv4 CIDR on the Amazon Web Services side of the VPN connection. */
  remoteIpv4NetworkCidr?: string;
  /** The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection. */
  localIpv6NetworkCidr?: string;
  /** The IPv6 CIDR on the Amazon Web Services side of the VPN connection. */
  remoteIpv6NetworkCidr?: string;
  /**
   * The type of IPv4 address assigned to the outside interface of the customer gateway. Valid
   * values: PrivateIpv4 | PublicIpv4 | Ipv6 Default: PublicIpv4
   */
  outsideIpAddressType?: string;
  /** The transit gateway attachment ID in use for the VPN tunnel. */
  transportTransitGatewayAttachmentId?: string;
  /** Indicates whether the VPN tunnels process IPv4 or IPv6 traffic. */
  tunnelInsideIpVersion?: TunnelInsideIpVersionVpnConnectionOptions;
  /** Indicates the VPN tunnel options. */
  tunnelOptions?: TunnelOption[];
  /**
   * The configured bandwidth for the VPN tunnel. Represents the current throughput capacity setting
   * for the tunnel connection. standard tunnel bandwidth supports up to 1.25 Gbps per tunnel while
   * large supports up to 5 Gbps per tunnel. If no tunnel bandwidth was specified for the
   * connection, standard is used as the default value.
   */
  tunnelBandwidth?: TunnelBandwidthVpnConnectionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApiSchema: Schema<VpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApi> =
  s.object<VpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApi>(
    {
      enableAcceleration: s.optional(s.boolean()),
      staticRoutesOnly: s.optional(s.boolean()),
      localIpv4NetworkCidr: s.optional(s.string()),
      remoteIpv4NetworkCidr: s.optional(s.string()),
      localIpv6NetworkCidr: s.optional(s.string()),
      remoteIpv6NetworkCidr: s.optional(s.string()),
      outsideIpAddressType: s.optional(s.string()),
      transportTransitGatewayAttachmentId: s.optional(s.string()),
      tunnelInsideIpVersion: s.optional(s.lazy(() => tunnelInsideIpVersionVpnConnectionOptionsSchema)),
      tunnelOptions: s.optional(s.array(s.lazy(() => tunnelOptionSchema))),
      tunnelBandwidth: s.optional(s.lazy(() => tunnelBandwidthVpnConnectionOptionsSchema)),
      _keysMap: {
        enableAcceleration: "EnableAcceleration",
        staticRoutesOnly: "StaticRoutesOnly",
        localIpv4NetworkCidr: "LocalIpv4NetworkCidr",
        remoteIpv4NetworkCidr: "RemoteIpv4NetworkCidr",
        localIpv6NetworkCidr: "LocalIpv6NetworkCidr",
        remoteIpv6NetworkCidr: "RemoteIpv6NetworkCidr",
        outsideIpAddressType: "OutsideIpAddressType",
        transportTransitGatewayAttachmentId: "TransportTransitGatewayAttachmentId",
        tunnelInsideIpVersion: "TunnelInsideIpVersion",
        tunnelOptions: "TunnelOptions",
        tunnelBandwidth: "TunnelBandwidth",
      },
    },
    { additionalProperties: s.json() },
  );
