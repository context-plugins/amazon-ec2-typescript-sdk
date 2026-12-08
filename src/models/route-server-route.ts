import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeServerRouteInstallationDetailSchema,
  type RouteServerRouteInstallationDetail,
} from "./route-server-route-installation-detail.js";
import { routeStatusSchema, type RouteStatus } from "./route-status.js";

export type RouteServerRoute = {
  /** The ID of the route server endpoint that received this route. */
  routeServerEndpointId?: string;
  /** The ID of the route server peer that advertised this route. */
  routeServerPeerId?: string;
  /** Details about the installation status of this route in route tables. */
  routeInstallationDetails?: RouteServerRouteInstallationDetail[];
  /**
   * The current status of the route in the routing database. Values are in-rib or in-fib depending
   * on if the routes are in the RIB or the FIB database. The Routing Information Base (RIB) serves
   * as a database that stores all the routing information and network topology data collected by a
   * router or routing system, such as routes learned from BGP peers. The RIB is constantly updated
   * as new routing information is received or existing routes change. This ensures that the route
   * server always has the most current view of the network topology and can make optimal routing
   * decisions. The Forwarding Informa
   */
  routeStatus?: RouteStatus;
  /** The destination CIDR block of the route. */
  prefix?: string;
  /** The AS path attributes of the BGP route. */
  asPaths?: string[];
  /** The Multi-Exit Discriminator (MED) value of the BGP route. */
  med?: number;
  /** The IP address for the next hop. */
  nextHopIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerRouteSchema: Schema<RouteServerRoute> = s.object<RouteServerRoute>(
  {
    routeServerEndpointId: s.optional(s.string()),
    routeServerPeerId: s.optional(s.string()),
    routeInstallationDetails: s.optional(s.array(s.lazy(() => routeServerRouteInstallationDetailSchema))),
    routeStatus: s.optional(s.lazy(() => routeStatusSchema)),
    prefix: s.optional(s.string()),
    asPaths: s.optional(s.array(s.string())),
    med: s.optional(s.int()),
    nextHopIp: s.optional(s.string()),
    _keysMap: {
      routeServerEndpointId: "RouteServerEndpointId",
      routeServerPeerId: "RouteServerPeerId",
      routeInstallationDetails: "RouteInstallationDetails",
      routeStatus: "RouteStatus",
      prefix: "Prefix",
      asPaths: "AsPaths",
      med: "Med",
      nextHopIp: "NextHopIp",
    },
  },
  { additionalProperties: s.json() },
);
