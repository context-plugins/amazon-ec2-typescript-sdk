import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnRouteStatusSchema, type ClientVpnRouteStatus } from "./client-vpn-route-status.js";

export type DeleteClientVpnRouteResult = {
  status?: ClientVpnRouteStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClientVpnRouteResultSchema: Schema<DeleteClientVpnRouteResult> =
  s.object<DeleteClientVpnRouteResult>(
    {
      status: s.optional(s.lazy(() => clientVpnRouteStatusSchema)),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
