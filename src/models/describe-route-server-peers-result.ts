import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerPeerSchema, type RouteServerPeer } from "./route-server-peer.js";

export type DescribeRouteServerPeersResult = {
  /** Information about the described route server peers. */
  routeServerPeers?: RouteServerPeer[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRouteServerPeersResultSchema: Schema<DescribeRouteServerPeersResult> =
  s.object<DescribeRouteServerPeersResult>(
    {
      routeServerPeers: s.optional(s.array(s.lazy(() => routeServerPeerSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routeServerPeers: "RouteServerPeers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
