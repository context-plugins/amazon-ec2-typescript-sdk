import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateRouteServerEndpointRequest = {
  /** @default "CreateRouteServerEndpoint" */
  action?: "CreateRouteServerEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the route server for which to create an endpoint. */
  routeServerId: string;
  /** The ID of the subnet in which to create the route server endpoint. */
  subnetId: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply to the route server endpoint during creation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRouteServerEndpointRequestSchema: Schema<ActionCreateRouteServerEndpointRequest> =
  s.object<ActionCreateRouteServerEndpointRequest>(
    {
      action: s.defaulted(s.literal("CreateRouteServerEndpoint"), "CreateRouteServerEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerId: s.string(),
      subnetId: s.string(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerId: "RouteServerId",
        subnetId: "SubnetId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
