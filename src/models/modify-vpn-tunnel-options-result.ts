import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpnConnectionSchema, type VpnConnection } from "./vpn-connection.js";

export type ModifyVpnTunnelOptionsResult = {
  vpnConnection?: VpnConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpnTunnelOptionsResultSchema: Schema<ModifyVpnTunnelOptionsResult> =
  s.object<ModifyVpnTunnelOptionsResult>(
    {
      vpnConnection: s.optional(s.lazy(() => vpnConnectionSchema)),
      _keysMap: {
        vpnConnection: "VpnConnection",
      },
    },
    { additionalProperties: s.json() },
  );
