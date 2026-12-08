import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteClientVpnRouteRequest = {
  /** @default "DeleteClientVpnRoute" */
  action?: "DeleteClientVpnRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDeleteClientVpnRouteRequestSchema: Schema<ActionDeleteClientVpnRouteRequest> =
  s.object<ActionDeleteClientVpnRouteRequest>(
    {
      action: s.defaulted(s.literal("DeleteClientVpnRoute"), "DeleteClientVpnRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      targetVpcSubnetId: s.optional(s.string()),
      destinationCidrBlock: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        targetVpcSubnetId: "TargetVpcSubnetId",
        destinationCidrBlock: "DestinationCidrBlock",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
