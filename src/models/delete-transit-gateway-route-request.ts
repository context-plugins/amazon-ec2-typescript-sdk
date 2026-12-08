import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTransitGatewayRouteRequest = {
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /** The CIDR range for the route. This must match the CIDR for the route exactly. */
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

export const deleteTransitGatewayRouteRequestSchema: Schema<DeleteTransitGatewayRouteRequest> =
  s.object<DeleteTransitGatewayRouteRequest>(
    {
      transitGatewayRouteTableId: s.string(),
      destinationCidrBlock: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        destinationCidrBlock: "DestinationCidrBlock",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
