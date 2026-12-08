import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The desired bandwidth specification for the VPN tunnel, used when creating or modifying VPN
 * connection options to set the tunnel's throughput capacity. standard supports up to 1.25 Gbps per
 * tunnel, while large supports up to 5 Gbps per tunnel. The default value is standard. Existing VPN
 * connections without a bandwidth setting will automatically default to standard.
 */
export const TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi = {
  Standard: "standard",
  Large: "large",
} as const;
export type TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi =
  | (typeof TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi)[keyof typeof TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi]
  | (string & {});

export const tunnelBandwidthAmazonElasticComputeCloudVpnConnectionApiSchema: EnumSchema<TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi> =
  s.enumOf<TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi>(
    TunnelBandwidthAmazonElasticComputeCloudVpnConnectionApi,
  );
