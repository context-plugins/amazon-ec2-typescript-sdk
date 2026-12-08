import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateRouteServerRequest = {
  /** @default "DisassociateRouteServer" */
  action?: "DisassociateRouteServer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the route server to disassociate. */
  routeServerId: string;
  /** The ID of the VPC to disassociate from the route server. */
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

export const actionDisassociateRouteServerRequestSchema: Schema<ActionDisassociateRouteServerRequest> =
  s.object<ActionDisassociateRouteServerRequest>(
    {
      action: s.defaulted(s.literal("DisassociateRouteServer"), "DisassociateRouteServer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerId: s.string(),
      vpcId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerId: "RouteServerId",
        vpcId: "VpcId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
