import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localGatewayRouteSchema, type LocalGatewayRoute } from "./local-gateway-route.js";

export type SearchLocalGatewayRoutesResult = {
  /** Information about the routes. */
  routes?: LocalGatewayRoute[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchLocalGatewayRoutesResultSchema: Schema<SearchLocalGatewayRoutesResult> =
  s.object<SearchLocalGatewayRoutesResult>(
    {
      routes: s.optional(s.array(s.lazy(() => localGatewayRouteSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routes: "Routes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
