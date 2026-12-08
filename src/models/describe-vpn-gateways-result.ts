import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpnGatewaySchema, type VpnGateway } from "./vpn-gateway.js";

export type DescribeVpnGatewaysResult = {
  /** Information about one or more virtual private gateways. */
  vpnGateways?: VpnGateway[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpnGatewaysResultSchema: Schema<DescribeVpnGatewaysResult> =
  s.object<DescribeVpnGatewaysResult>(
    {
      vpnGateways: s.optional(s.array(s.lazy(() => vpnGatewaySchema))),
      _keysMap: {
        vpnGateways: "VpnGateways",
      },
    },
    { additionalProperties: s.json() },
  );
