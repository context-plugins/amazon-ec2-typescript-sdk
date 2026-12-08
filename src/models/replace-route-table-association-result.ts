import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeTableAssociationStateSchema,
  type RouteTableAssociationState,
} from "./route-table-association-state.js";

export type ReplaceRouteTableAssociationResult = {
  /** The ID of the new association. */
  newAssociationId?: string;
  associationState?: RouteTableAssociationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceRouteTableAssociationResultSchema: Schema<ReplaceRouteTableAssociationResult> =
  s.object<ReplaceRouteTableAssociationResult>(
    {
      newAssociationId: s.optional(s.string()),
      associationState: s.optional(s.lazy(() => routeTableAssociationStateSchema)),
      _keysMap: {
        newAssociationId: "NewAssociationId",
        associationState: "AssociationState",
      },
    },
    { additionalProperties: s.json() },
  );
