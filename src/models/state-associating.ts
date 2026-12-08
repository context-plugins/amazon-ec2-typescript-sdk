import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the association. */
export const StateAssociating = {
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
} as const;
export type StateAssociating = (typeof StateAssociating)[keyof typeof StateAssociating] | (string & {});

export const stateAssociatingSchema: EnumSchema<StateAssociating> =
  s.enumOf<StateAssociating>(StateAssociating);
