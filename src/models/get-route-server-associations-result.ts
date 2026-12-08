import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerAssociationSchema, type RouteServerAssociation } from "./route-server-association.js";

export type GetRouteServerAssociationsResult = {
  /** Information about the associations for the specified route server. */
  routeServerAssociations?: RouteServerAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteServerAssociationsResultSchema: Schema<GetRouteServerAssociationsResult> =
  s.object<GetRouteServerAssociationsResult>(
    {
      routeServerAssociations: s.optional(s.array(s.lazy(() => routeServerAssociationSchema))),
      _keysMap: {
        routeServerAssociations: "RouteServerAssociations",
      },
    },
    { additionalProperties: s.json() },
  );
