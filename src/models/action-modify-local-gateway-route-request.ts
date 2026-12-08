import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyLocalGatewayRouteRequest = {
  /** @default "ModifyLocalGatewayRoute" */
  action?: "ModifyLocalGatewayRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The CIDR block used for destination matches. The value that you provide must match the CIDR of
   * an existing route in the table.
   */
  destinationCidrBlock?: string;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /** The ID of the virtual interface group. */
  localGatewayVirtualInterfaceGroupId?: string;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The ID of the prefix list. Use a prefix list in place of DestinationCidrBlock. You cannot use
   * DestinationPrefixListId and DestinationCidrBlock in the same request.
   */
  destinationPrefixListId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyLocalGatewayRouteRequestSchema: Schema<ActionModifyLocalGatewayRouteRequest> =
  s.object<ActionModifyLocalGatewayRouteRequest>(
    {
      action: s.defaulted(s.literal("ModifyLocalGatewayRoute"), "ModifyLocalGatewayRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationCidrBlock: s.optional(s.string()),
      localGatewayRouteTableId: s.string(),
      localGatewayVirtualInterfaceGroupId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      destinationPrefixListId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationCidrBlock: "DestinationCidrBlock",
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        networkInterfaceId: "NetworkInterfaceId",
        dryRun: "DryRun",
        destinationPrefixListId: "DestinationPrefixListId",
      },
    },
    { additionalProperties: s.json() },
  );
