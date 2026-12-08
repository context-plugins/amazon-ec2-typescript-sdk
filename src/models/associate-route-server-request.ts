import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateRouteServerRequest = {
  /** The unique identifier for the route server to be associated. */
  routeServerId: string;
  /** The ID of the VPC to associate with the route server. */
  vpcId: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateRouteServerRequestSchema: Schema<AssociateRouteServerRequest> =
  s.object<AssociateRouteServerRequest>(
    {
      routeServerId: s.string(),
      vpcId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        routeServerId: "RouteServerId",
        vpcId: "VpcId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
