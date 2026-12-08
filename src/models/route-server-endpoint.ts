import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudRouteServerEndpointApiSchema,
  type StateAmazonElasticComputeCloudRouteServerEndpointApi,
} from "./state-amazon-elastic-compute-cloud-route-server-endpoint-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type RouteServerEndpoint = {
  /** The ID of the route server associated with this endpoint. */
  routeServerId?: string;
  /** The unique identifier of the route server endpoint. */
  routeServerEndpointId?: string;
  /** The ID of the VPC containing the endpoint. */
  vpcId?: string;
  /** The ID of the subnet to place the route server endpoint into. */
  subnetId?: string;
  /** The ID of the Elastic network interface for the endpoint. */
  eniId?: string;
  /** The IP address of the Elastic network interface for the endpoint. */
  eniAddress?: string;
  /** The current state of the route server endpoint. */
  state?: StateAmazonElasticComputeCloudRouteServerEndpointApi;
  /** The reason for any failure in endpoint creation or operation. */
  failureReason?: string;
  /** Any tags assigned to the route server endpoint. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerEndpointSchema: Schema<RouteServerEndpoint> = s.object<RouteServerEndpoint>(
  {
    routeServerId: s.optional(s.string()),
    routeServerEndpointId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    eniId: s.optional(s.string()),
    eniAddress: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudRouteServerEndpointApiSchema)),
    failureReason: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      routeServerId: "RouteServerId",
      routeServerEndpointId: "RouteServerEndpointId",
      vpcId: "VpcId",
      subnetId: "SubnetId",
      eniId: "EniId",
      eniAddress: "EniAddress",
      state: "State",
      failureReason: "FailureReason",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
