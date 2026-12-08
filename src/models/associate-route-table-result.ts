import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeTableAssociationStateSchema,
  type RouteTableAssociationState,
} from "./route-table-association-state.js";

export type AssociateRouteTableResult = {
  /** The route table association ID. This ID is required for disassociating the route table. */
  associationId?: string;
  associationState?: RouteTableAssociationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateRouteTableResultSchema: Schema<AssociateRouteTableResult> =
  s.object<AssociateRouteTableResult>(
    {
      associationId: s.optional(s.string()),
      associationState: s.optional(s.lazy(() => routeTableAssociationStateSchema)),
      _keysMap: {
        associationId: "AssociationId",
        associationState: "AssociationState",
      },
    },
    { additionalProperties: s.json() },
  );
