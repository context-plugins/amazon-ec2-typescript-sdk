import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamDiscoveredRouteSchema, type IpamDiscoveredRoute } from "./ipam-discovered-route.js";

export type GetIpamDiscoveredRoutesResult = {
  /** The discovered BGP routes. */
  ipamDiscoveredRoutes?: IpamDiscoveredRoute[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamDiscoveredRoutesResultSchema: Schema<GetIpamDiscoveredRoutesResult> =
  s.object<GetIpamDiscoveredRoutesResult>(
    {
      ipamDiscoveredRoutes: s.optional(s.array(s.lazy(() => ipamDiscoveredRouteSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamDiscoveredRoutes: "IpamDiscoveredRoutes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
