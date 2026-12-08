import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteClientVpnRouteRequest = {
  /** The ID of the Client VPN endpoint from which the route is to be deleted. */
  clientVpnEndpointId: string;
  /** The ID of the target subnet used by the route. */
  targetVpcSubnetId?: string;
  /** The IPv4 address range, in CIDR notation, of the route to be deleted. */
  destinationCidrBlock: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClientVpnRouteRequestSchema: Schema<DeleteClientVpnRouteRequest> =
  s.object<DeleteClientVpnRouteRequest>(
    {
      clientVpnEndpointId: s.string(),
      targetVpcSubnetId: s.optional(s.string()),
      destinationCidrBlock: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        targetVpcSubnetId: "TargetVpcSubnetId",
        destinationCidrBlock: "DestinationCidrBlock",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
