import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localGatewayRouteSchema, type LocalGatewayRoute } from "./local-gateway-route.js";

export type CreateLocalGatewayRouteResult = {
  route?: LocalGatewayRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLocalGatewayRouteResultSchema: Schema<CreateLocalGatewayRouteResult> =
  s.object<CreateLocalGatewayRouteResult>(
    {
      route: s.optional(s.lazy(() => localGatewayRouteSchema)),
      _keysMap: {
        route: "Route",
      },
    },
    { additionalProperties: s.json() },
  );
