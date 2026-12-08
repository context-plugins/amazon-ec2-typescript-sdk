import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeVpnTunnelStatusSchema, type ActiveVpnTunnelStatus } from "./active-vpn-tunnel-status.js";

export type GetActiveVpnTunnelStatusResult = {
  activeVpnTunnelStatus?: ActiveVpnTunnelStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getActiveVpnTunnelStatusResultSchema: Schema<GetActiveVpnTunnelStatusResult> =
  s.object<GetActiveVpnTunnelStatusResult>(
    {
      activeVpnTunnelStatus: s.optional(s.lazy(() => activeVpnTunnelStatusSchema)),
      _keysMap: {
        activeVpnTunnelStatus: "ActiveVpnTunnelStatus",
      },
    },
    { additionalProperties: s.json() },
  );
