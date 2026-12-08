import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnEndpointStatusSchema, type ClientVpnEndpointStatus } from "./client-vpn-endpoint-status.js";

export type CreateClientVpnEndpointResult = {
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId?: string;
  status?: ClientVpnEndpointStatus;
  /** The DNS name to be used by clients when establishing their VPN session. */
  dnsName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClientVpnEndpointResultSchema: Schema<CreateClientVpnEndpointResult> =
  s.object<CreateClientVpnEndpointResult>(
    {
      clientVpnEndpointId: s.optional(s.string()),
      status: s.optional(s.lazy(() => clientVpnEndpointStatusSchema)),
      dnsName: s.optional(s.string()),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        status: "Status",
        dnsName: "DnsName",
      },
    },
    { additionalProperties: s.json() },
  );
