import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeClientVpnEndpointStatusSchema,
  type CodeClientVpnEndpointStatus,
} from "./code-client-vpn-endpoint-status.js";

export type ClientVpnEndpointStatus = {
  /**
   * The state of the Client VPN endpoint. Possible states include: pending-associate - The Client
   * VPN endpoint has been created but no target networks have been associated. The Client VPN
   * endpoint cannot accept connections. available - The Client VPN endpoint has been created and a
   * target network has been associated. The Client VPN endpoint can accept connections. deleting -
   * The Client VPN endpoint is being deleted. The Client VPN endpoint cannot accept connections.
   * deleted - The Client VPN endpoint has been deleted. The Client VPN endpoint cannot accept
   * connections. pending - The Client VPN endpo
   */
  code?: CodeClientVpnEndpointStatus;
  /** A message about the status of the Client VPN endpoint. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnEndpointStatusSchema: Schema<ClientVpnEndpointStatus> =
  s.object<ClientVpnEndpointStatus>(
    {
      code: s.optional(s.lazy(() => codeClientVpnEndpointStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
