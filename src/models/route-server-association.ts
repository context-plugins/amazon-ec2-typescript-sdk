import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateRouteServerAssociationSchema,
  type StateRouteServerAssociation,
} from "./state-route-server-association.js";

export type RouteServerAssociation = {
  /** The ID of the associated route server. */
  routeServerId?: string;
  /** The ID of the associated VPC. */
  vpcId?: string;
  /** The current state of the association. */
  state?: StateRouteServerAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerAssociationSchema: Schema<RouteServerAssociation> = s.object<RouteServerAssociation>(
  {
    routeServerId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateRouteServerAssociationSchema)),
    _keysMap: {
      routeServerId: "RouteServerId",
      vpcId: "VpcId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
