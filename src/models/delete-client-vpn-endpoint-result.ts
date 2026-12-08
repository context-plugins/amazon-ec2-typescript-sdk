import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnEndpointStatusSchema, type ClientVpnEndpointStatus } from "./client-vpn-endpoint-status.js";

export type DeleteClientVpnEndpointResult = {
  status?: ClientVpnEndpointStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClientVpnEndpointResultSchema: Schema<DeleteClientVpnEndpointResult> =
  s.object<DeleteClientVpnEndpointResult>(
    {
      status: s.optional(s.lazy(() => clientVpnEndpointStatusSchema)),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
