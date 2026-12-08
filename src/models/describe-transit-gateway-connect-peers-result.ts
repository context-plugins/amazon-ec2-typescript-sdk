import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayConnectPeerSchema,
  type TransitGatewayConnectPeer,
} from "./transit-gateway-connect-peer.js";

export type DescribeTransitGatewayConnectPeersResult = {
  /** Information about the Connect peers. */
  transitGatewayConnectPeers?: TransitGatewayConnectPeer[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayConnectPeersResultSchema: Schema<DescribeTransitGatewayConnectPeersResult> =
  s.object<DescribeTransitGatewayConnectPeersResult>(
    {
      transitGatewayConnectPeers: s.optional(s.array(s.lazy(() => transitGatewayConnectPeerSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayConnectPeers: "TransitGatewayConnectPeers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
