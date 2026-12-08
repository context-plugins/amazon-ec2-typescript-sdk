import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicate whether the VPN tunnels process IPv4 or IPv6 traffic. Default: ipv4 */
export const TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi =
  | (typeof TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi)[keyof typeof TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi]
  | (string & {});

export const tunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApiSchema: EnumSchema<TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi> =
  s.enumOf<TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi>(
    TunnelInsideIpVersionAmazonElasticComputeCloudVpnConnectionApi,
  );
