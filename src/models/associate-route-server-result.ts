import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerAssociationSchema, type RouteServerAssociation } from "./route-server-association.js";

export type AssociateRouteServerResult = {
  routeServerAssociation?: RouteServerAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateRouteServerResultSchema: Schema<AssociateRouteServerResult> =
  s.object<AssociateRouteServerResult>(
    {
      routeServerAssociation: s.optional(s.lazy(() => routeServerAssociationSchema)),
      _keysMap: {
        routeServerAssociation: "RouteServerAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
