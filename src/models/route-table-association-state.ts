import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateRouteTableAssociationStateSchema,
  type StateRouteTableAssociationState,
} from "./state-route-table-association-state.js";

export type RouteTableAssociationState = {
  /** The state of the association. */
  state?: StateRouteTableAssociationState;
  /** The status message, if applicable. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeTableAssociationStateSchema: Schema<RouteTableAssociationState> =
  s.object<RouteTableAssociationState>(
    {
      state: s.optional(s.lazy(() => stateRouteTableAssociationStateSchema)),
      statusMessage: s.optional(s.string()),
      _keysMap: {
        state: "State",
        statusMessage: "StatusMessage",
      },
    },
    { additionalProperties: s.json() },
  );
