import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteRouteRequest = {
  /** @default "DeleteRoute" */
  action?: "DeleteRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the prefix list for the route. */
  destinationPrefixListId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the route table. */
  routeTableId: string;
  /**
   * The IPv4 CIDR range for the route. The value you specify must match the CIDR for the route
   * exactly.
   */
  destinationCidrBlock?: string;
  /**
   * The IPv6 CIDR range for the route. The value you specify must match the CIDR for the route
   * exactly.
   */
  destinationIpv6CidrBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteRouteRequestSchema: Schema<ActionDeleteRouteRequest> =
  s.object<ActionDeleteRouteRequest>(
    {
      action: s.defaulted(s.literal("DeleteRoute"), "DeleteRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationPrefixListId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      routeTableId: s.string(),
      destinationCidrBlock: s.optional(s.string()),
      destinationIpv6CidrBlock: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationPrefixListId: "DestinationPrefixListId",
        dryRun: "DryRun",
        routeTableId: "RouteTableId",
        destinationCidrBlock: "DestinationCidrBlock",
        destinationIpv6CidrBlock: "DestinationIpv6CidrBlock",
      },
    },
    { additionalProperties: s.json() },
  );
