import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceRouteTableAssociationRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The association ID. */
  associationId: string;
  /** The ID of the new route table to associate with the subnet. */
  routeTableId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceRouteTableAssociationRequestSchema: Schema<ReplaceRouteTableAssociationRequest> =
  s.object<ReplaceRouteTableAssociationRequest>(
    {
      dryRun: s.optional(s.boolean()),
      associationId: s.string(),
      routeTableId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        associationId: "AssociationId",
        routeTableId: "RouteTableId",
      },
    },
    { additionalProperties: s.json() },
  );
