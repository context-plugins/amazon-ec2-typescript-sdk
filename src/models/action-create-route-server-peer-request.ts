import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeServerBgpOptionsRequestSchema,
  type RouteServerBgpOptionsRequest,
} from "./route-server-bgp-options-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateRouteServerPeerRequest = {
  /** @default "CreateRouteServerPeer" */
  action?: "CreateRouteServerPeer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the route server endpoint for which to create a peer. */
  routeServerEndpointId: string;
  /** The IPv4 address of the peer device. */
  peerAddress: string;
  bgpOptions: RouteServerBgpOptionsRequest;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply to the route server peer during creation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRouteServerPeerRequestSchema: Schema<ActionCreateRouteServerPeerRequest> =
  s.object<ActionCreateRouteServerPeerRequest>(
    {
      action: s.defaulted(s.literal("CreateRouteServerPeer"), "CreateRouteServerPeer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerEndpointId: s.string(),
      peerAddress: s.string(),
      bgpOptions: routeServerBgpOptionsRequestSchema,
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerEndpointId: "RouteServerEndpointId",
        peerAddress: "PeerAddress",
        bgpOptions: "BgpOptions",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
