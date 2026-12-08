import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateLocalGatewayRouteRequest = {
  /** @default "CreateLocalGatewayRoute" */
  action?: "CreateLocalGatewayRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The CIDR range used for destination matches. Routing decisions are based on the most specific
   * match.
   */
  destinationCidrBlock?: string;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /** The ID of the virtual interface group. */
  localGatewayVirtualInterfaceGroupId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /**
   * The ID of the prefix list. Use a prefix list in place of DestinationCidrBlock. You cannot use
   * DestinationPrefixListId and DestinationCidrBlock in the same request.
   */
  destinationPrefixListId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLocalGatewayRouteRequestSchema: Schema<ActionCreateLocalGatewayRouteRequest> =
  s.object<ActionCreateLocalGatewayRouteRequest>(
    {
      action: s.defaulted(s.literal("CreateLocalGatewayRoute"), "CreateLocalGatewayRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationCidrBlock: s.optional(s.string()),
      localGatewayRouteTableId: s.string(),
      localGatewayVirtualInterfaceGroupId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.optional(s.string()),
      destinationPrefixListId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationCidrBlock: "DestinationCidrBlock",
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        destinationPrefixListId: "DestinationPrefixListId",
      },
    },
    { additionalProperties: s.json() },
  );
