import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the route in the routing database. Values are in-rib or in-fib depending on
 * if the routes are in the RIB or the FIB database. The Routing Information Base (RIB) serves as a
 * database that stores all the routing information and network topology data collected by a router
 * or routing system, such as routes learned from BGP peers. The RIB is constantly updated as new
 * routing information is received or existing routes change. This ensures that the route server
 * always has the most current view of the network topology and can make optimal routing decisions.
 * The Forwarding Informa
 */
export const RouteStatus = {
  InRib: "in-rib",
  InFib: "in-fib",
} as const;
export type RouteStatus = (typeof RouteStatus)[keyof typeof RouteStatus] | (string & {});

export const routeStatusSchema: EnumSchema<RouteStatus> = s.enumOf<RouteStatus>(RouteStatus);
