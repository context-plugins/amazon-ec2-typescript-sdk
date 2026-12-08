import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerBfdStatusSchema, type RouteServerBfdStatus } from "./route-server-bfd-status.js";
import { routeServerBgpOptionsSchema, type RouteServerBgpOptions } from "./route-server-bgp-options.js";
import { routeServerBgpStatusSchema, type RouteServerBgpStatus } from "./route-server-bgp-status.js";
import {
  stateAmazonElasticComputeCloudRouteServerPeerApiSchema,
  type StateAmazonElasticComputeCloudRouteServerPeerApi,
} from "./state-amazon-elastic-compute-cloud-route-server-peer-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type RouteServerPeer = {
  /** The unique identifier of the route server peer. */
  routeServerPeerId?: string;
  /** The ID of the route server endpoint associated with this peer. */
  routeServerEndpointId?: string;
  /** The ID of the route server associated with this peer. */
  routeServerId?: string;
  /** The ID of the VPC containing the route server peer. */
  vpcId?: string;
  /** The ID of the subnet containing the route server peer. */
  subnetId?: string;
  /** The current state of the route server peer. */
  state?: StateAmazonElasticComputeCloudRouteServerPeerApi;
  /** The reason for any failure in peer creation or operation. */
  failureReason?: string;
  /** The ID of the Elastic network interface for the route server endpoint. */
  endpointEniId?: string;
  /** The IP address of the Elastic network interface for the route server endpoint. */
  endpointEniAddress?: string;
  /** The IPv4 address of the peer device. */
  peerAddress?: string;
  bgpOptions?: RouteServerBgpOptions;
  bgpStatus?: RouteServerBgpStatus;
  bfdStatus?: RouteServerBfdStatus;
  /** Any tags assigned to the route server peer. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerPeerSchema: Schema<RouteServerPeer> = s.object<RouteServerPeer>(
  {
    routeServerPeerId: s.optional(s.string()),
    routeServerEndpointId: s.optional(s.string()),
    routeServerId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudRouteServerPeerApiSchema)),
    failureReason: s.optional(s.string()),
    endpointEniId: s.optional(s.string()),
    endpointEniAddress: s.optional(s.string()),
    peerAddress: s.optional(s.string()),
    bgpOptions: s.optional(s.lazy(() => routeServerBgpOptionsSchema)),
    bgpStatus: s.optional(s.lazy(() => routeServerBgpStatusSchema)),
    bfdStatus: s.optional(s.lazy(() => routeServerBfdStatusSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      routeServerPeerId: "RouteServerPeerId",
      routeServerEndpointId: "RouteServerEndpointId",
      routeServerId: "RouteServerId",
      vpcId: "VpcId",
      subnetId: "SubnetId",
      state: "State",
      failureReason: "FailureReason",
      endpointEniId: "EndpointEniId",
      endpointEniAddress: "EndpointEniAddress",
      peerAddress: "PeerAddress",
      bgpOptions: "BgpOptions",
      bgpStatus: "BgpStatus",
      bfdStatus: "BfdStatus",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
