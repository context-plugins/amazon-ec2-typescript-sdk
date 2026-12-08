import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionReplaceTransitGatewayRouteRequest = {
  /** @default "ReplaceTransitGatewayRoute" */
  action?: "ReplaceTransitGatewayRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The CIDR range used for the destination match. Routing decisions are based on the most specific
   * match.
   */
  destinationCidrBlock: string;
  /** The ID of the route table. */
  transitGatewayRouteTableId: string;
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** Indicates whether traffic matching this route is to be dropped. */
  blackhole?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReplaceTransitGatewayRouteRequestSchema: Schema<ActionReplaceTransitGatewayRouteRequest> =
  s.object<ActionReplaceTransitGatewayRouteRequest>(
    {
      action: s.defaulted(s.literal("ReplaceTransitGatewayRoute"), "ReplaceTransitGatewayRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationCidrBlock: s.string(),
      transitGatewayRouteTableId: s.string(),
      transitGatewayAttachmentId: s.optional(s.string()),
      blackhole: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationCidrBlock: "DestinationCidrBlock",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        blackhole: "Blackhole",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
