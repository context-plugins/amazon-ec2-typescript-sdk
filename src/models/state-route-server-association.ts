import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the association. */
export const StateRouteServerAssociation = {
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
} as const;
export type StateRouteServerAssociation =
  | (typeof StateRouteServerAssociation)[keyof typeof StateRouteServerAssociation]
  | (string & {});

export const stateRouteServerAssociationSchema: EnumSchema<StateRouteServerAssociation> =
  s.enumOf<StateRouteServerAssociation>(StateRouteServerAssociation);
