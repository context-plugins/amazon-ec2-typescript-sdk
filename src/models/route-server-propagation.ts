import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudRouteServerPropagationApiSchema,
  type StateAmazonElasticComputeCloudRouteServerPropagationApi,
} from "./state-amazon-elastic-compute-cloud-route-server-propagation-api.js";

export type RouteServerPropagation = {
  /** The ID of the route server configured for route propagation. */
  routeServerId?: string;
  /** The ID of the route table configured for route server propagation. */
  routeTableId?: string;
  /** The current state of route propagation. */
  state?: StateAmazonElasticComputeCloudRouteServerPropagationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerPropagationSchema: Schema<RouteServerPropagation> = s.object<RouteServerPropagation>(
  {
    routeServerId: s.optional(s.string()),
    routeTableId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudRouteServerPropagationApiSchema)),
    _keysMap: {
      routeServerId: "RouteServerId",
      routeTableId: "RouteTableId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
