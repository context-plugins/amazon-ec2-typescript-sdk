import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpnConnectionAmazonElasticComputeCloudVpnConnectionApiSchema,
  type VpnConnectionAmazonElasticComputeCloudVpnConnectionApi,
} from "./vpn-connection-amazon-elastic-compute-cloud-vpn-connection-api.js";

export type DescribeVpnConnectionsResult = {
  /** Information about one or more VPN connections. */
  vpnConnections?: VpnConnectionAmazonElasticComputeCloudVpnConnectionApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpnConnectionsResultSchema: Schema<DescribeVpnConnectionsResult> =
  s.object<DescribeVpnConnectionsResult>(
    {
      vpnConnections: s.optional(
        s.array(s.lazy(() => vpnConnectionAmazonElasticComputeCloudVpnConnectionApiSchema)),
      ),
      _keysMap: {
        vpnConnections: "VpnConnections",
      },
    },
    { additionalProperties: s.json() },
  );
