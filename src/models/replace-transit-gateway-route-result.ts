import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitGatewayRouteSchema, type TransitGatewayRoute } from "./transit-gateway-route.js";

export type ReplaceTransitGatewayRouteResult = {
  route?: TransitGatewayRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceTransitGatewayRouteResultSchema: Schema<ReplaceTransitGatewayRouteResult> =
  s.object<ReplaceTransitGatewayRouteResult>(
    {
      route: s.optional(s.lazy(() => transitGatewayRouteSchema)),
      _keysMap: {
        route: "Route",
      },
    },
    { additionalProperties: s.json() },
  );
