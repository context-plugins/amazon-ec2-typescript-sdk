import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonElasticComputeCloudRouteServerPeerApiSchema,
  type StatusAmazonElasticComputeCloudRouteServerPeerApi,
} from "./status-amazon-elastic-compute-cloud-route-server-peer-api.js";

export type RouteServerBgpStatus = {
  /**
   * The operational status of the BGP session. The status enables you to monitor session liveness
   * if you lack monitoring on your router/appliance.
   */
  status?: StatusAmazonElasticComputeCloudRouteServerPeerApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerBgpStatusSchema: Schema<RouteServerBgpStatus> = s.object<RouteServerBgpStatus>(
  {
    status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudRouteServerPeerApiSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
