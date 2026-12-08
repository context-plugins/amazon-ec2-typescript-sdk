import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateRouteTableRequest = {
  /** @default "AssociateRouteTable" */
  action?: "AssociateRouteTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the internet gateway or virtual private gateway. */
  gatewayId?: string;
  /**
   * The ID of a public IPv4 pool. A public IPv4 pool is a pool of IPv4 addresses that you've
   * brought to Amazon Web Services with BYOIP.
   */
  publicIpv4Pool?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the subnet. */
  subnetId?: string;
  /** The ID of the route table. */
  routeTableId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateRouteTableRequestSchema: Schema<ActionAssociateRouteTableRequest> =
  s.object<ActionAssociateRouteTableRequest>(
    {
      action: s.defaulted(s.literal("AssociateRouteTable"), "AssociateRouteTable"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      gatewayId: s.optional(s.string()),
      publicIpv4Pool: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      subnetId: s.optional(s.string()),
      routeTableId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        gatewayId: "GatewayId",
        publicIpv4Pool: "PublicIpv4Pool",
        dryRun: "DryRun",
        subnetId: "SubnetId",
        routeTableId: "RouteTableId",
      },
    },
    { additionalProperties: s.json() },
  );
