import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLocalGatewayRouteTableVpcAssociationRequest = {
  /** The ID of the association. */
  localGatewayRouteTableVpcAssociationId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocalGatewayRouteTableVpcAssociationRequestSchema: Schema<DeleteLocalGatewayRouteTableVpcAssociationRequest> =
  s.object<DeleteLocalGatewayRouteTableVpcAssociationRequest>(
    {
      localGatewayRouteTableVpcAssociationId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayRouteTableVpcAssociationId: "LocalGatewayRouteTableVpcAssociationId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
