import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the association. */
export const StateRouteTableAssociationState = {
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  Failed: "failed",
} as const;
export type StateRouteTableAssociationState =
  | (typeof StateRouteTableAssociationState)[keyof typeof StateRouteTableAssociationState]
  | (string & {});

export const stateRouteTableAssociationStateSchema: EnumSchema<StateRouteTableAssociationState> =
  s.enumOf<StateRouteTableAssociationState>(StateRouteTableAssociationState);
