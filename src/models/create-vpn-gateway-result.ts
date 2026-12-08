import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpnGatewaySchema, type VpnGateway } from "./vpn-gateway.js";

export type CreateVpnGatewayResult = {
  vpnGateway?: VpnGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpnGatewayResultSchema: Schema<CreateVpnGatewayResult> = s.object<CreateVpnGatewayResult>(
  {
    vpnGateway: s.optional(s.lazy(() => vpnGatewaySchema)),
    _keysMap: {
      vpnGateway: "VpnGateway",
    },
  },
  { additionalProperties: s.json() },
);
