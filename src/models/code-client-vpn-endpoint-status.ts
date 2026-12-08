import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the Client VPN endpoint. Possible states include: pending-associate - The Client VPN
 * endpoint has been created but no target networks have been associated. The Client VPN endpoint
 * cannot accept connections. available - The Client VPN endpoint has been created and a target
 * network has been associated. The Client VPN endpoint can accept connections. deleting - The
 * Client VPN endpoint is being deleted. The Client VPN endpoint cannot accept connections. deleted
 * - The Client VPN endpoint has been deleted. The Client VPN endpoint cannot accept connections.
 * pending - The Client VPN endpo
 */
export const CodeClientVpnEndpointStatus = {
  PendingAssociate: "pending-associate",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
  Pending: "pending",
} as const;
export type CodeClientVpnEndpointStatus =
  | (typeof CodeClientVpnEndpointStatus)[keyof typeof CodeClientVpnEndpointStatus]
  | (string & {});

export const codeClientVpnEndpointStatusSchema: EnumSchema<CodeClientVpnEndpointStatus> =
  s.enumOf<CodeClientVpnEndpointStatus>(CodeClientVpnEndpointStatus);
