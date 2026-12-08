import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tunnelBandwidthAmazonElasticComputeCloudVpnConnectionApiSchema,
  type TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi,
} from "./tunnel-bandwidth-amazon-elastic-compute-cloud-vpn-connection-api.js";
import {
  tunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApiSchema,
  type TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi,
} from "./tunnel-inside-ip-version-amazon-elastic-compute-cloud-vpn-connection-api.js";
import {
  vpnTunnelOptionsSpecificationSchema,
  type VpnTunnelOptionsSpecification,
} from "./vpn-tunnel-options-specification.js";

export type VpnConnectionOptionsSpecification = {
  /** Indicate whether to enable acceleration for the VPN connection. Default: false */
  enableAcceleration?: boolean;
  /** Indicate whether the VPN tunnels process IPv4 or IPv6 traffic. Default: ipv4 */
  tunnelInsideIpVersion?: TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi;
  /** The tunnel options for the VPN connection. */
  tunnelOptions?: VpnTunnelOptionsSpecification[];
  /**
   * The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection. Default:
   * 0.0.0.0/0
   */
  localIpv4NetworkCidr?: string;
  /** The IPv4 CIDR on the Amazon Web Services side of the VPN connection. Default: 0.0.0.0/0 */
  remoteIpv4NetworkCidr?: string;
  /**
   * The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection. Default: ::/0
   */
  localIpv6NetworkCidr?: string;
  /** The IPv6 CIDR on the Amazon Web Services side of the VPN connection. Default: ::/0 */
  remoteIpv6NetworkCidr?: string;
  /**
   * The type of IP address assigned to the outside interface of the customer gateway device. Valid
   * values: PrivateIpv4 | PublicIpv4 | Ipv6 Default: PublicIpv4
   */
  outsideIpAddressType?: string;
  /**
   * The transit gateway attachment ID to use for the VPN tunnel. Required if OutsideIpAddressType
   * is set to PrivateIpv4.
   */
  transportTransitGatewayAttachmentId?: string;
  /**
   * The desired bandwidth specification for the VPN tunnel, used when creating or modifying VPN
   * connection options to set the tunnel's throughput capacity. standard supports up to 1.25 Gbps
   * per tunnel, while large supports up to 5 Gbps per tunnel. The default value is standard.
   * Existing VPN connections without a bandwidth setting will automatically default to standard.
   */
  tunnelBandwidth?: TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi;
  /**
   * Indicate whether the VPN connection uses static routes only. If you are creating a VPN
   * connection for a device that does not support BGP, you must specify true. Use
   * CreateVpnConnectionRoute to create a static route. Default: false
   */
  staticRoutesOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnConnectionOptionsSpecificationSchema: Schema<VpnConnectionOptionsSpecification> =
  s.object<VpnConnectionOptionsSpecification>(
    {
      enableAcceleration: s.optional(s.boolean()),
      tunnelInsideIpVersion: s.optional(
        s.lazy(() => tunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApiSchema),
      ),
      tunnelOptions: s.optional(s.array(s.lazy(() => vpnTunnelOptionsSpecificationSchema))),
      localIpv4NetworkCidr: s.optional(s.string()),
      remoteIpv4NetworkCidr: s.optional(s.string()),
      localIpv6NetworkCidr: s.optional(s.string()),
      remoteIpv6NetworkCidr: s.optional(s.string()),
      outsideIpAddressType: s.optional(s.string()),
      transportTransitGatewayAttachmentId: s.optional(s.string()),
      tunnelBandwidth: s.optional(
        s.lazy(() => tunnelBandwidthAmazonElasticComputeCloudVpnConnectionApiSchema),
      ),
      staticRoutesOnly: s.optional(s.boolean()),
      _keysMap: {
        enableAcceleration: "EnableAcceleration",
        tunnelInsideIpVersion: "TunnelInsideIpVersion",
        tunnelOptions: "TunnelOptions",
        localIpv4NetworkCidr: "LocalIpv4NetworkCidr",
        remoteIpv4NetworkCidr: "RemoteIpv4NetworkCidr",
        localIpv6NetworkCidr: "LocalIpv6NetworkCidr",
        remoteIpv6NetworkCidr: "RemoteIpv6NetworkCidr",
        outsideIpAddressType: "OutsideIpAddressType",
        transportTransitGatewayAttachmentId: "TransportTransitGatewayAttachmentId",
        tunnelBandwidth: "TunnelBandwidth",
        staticRoutesOnly: "StaticRoutesOnly",
      },
    },
    { additionalProperties: s.json() },
  );
