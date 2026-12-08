import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLocalGatewayRouteRequest = {
  /** @default "DeleteLocalGatewayRoute" */
  action?: "DeleteLocalGatewayRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The CIDR range for the route. This must match the CIDR for the route exactly. */
  destinationCidrBlock?: string;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Use a prefix list in place of DestinationCidrBlock. You cannot use DestinationPrefixListId and
   * DestinationCidrBlock in the same request.
   */
  destinationPrefixListId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLocalGatewayRouteRequestSchema: Schema<ActionDeleteLocalGatewayRouteRequest> =
  s.object<ActionDeleteLocalGatewayRouteRequest>(
    {
      action: s.defaulted(s.literal("DeleteLocalGatewayRoute"), "DeleteLocalGatewayRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationCidrBlock: s.optional(s.string()),
      localGatewayRouteTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      destinationPrefixListId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationCidrBlock: "DestinationCidrBlock",
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        dryRun: "DryRun",
        destinationPrefixListId: "DestinationPrefixListId",
      },
    },
    { additionalProperties: s.json() },
  );
