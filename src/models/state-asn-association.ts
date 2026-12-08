import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The association's state. */
export const StateAsnAssociation = {
  Disassociated: "disassociated",
  FailedDisassociation: "failed-disassociation",
  FailedAssociation: "failed-association",
  PendingDisassociation: "pending-disassociation",
  PendingAssociation: "pending-association",
  Associated: "associated",
} as const;
export type StateAsnAssociation =
  | (typeof StateAsnAssociation)[keyof typeof StateAsnAssociation]
  | (string & {});

export const stateAsnAssociationSchema: EnumSchema<StateAsnAssociation> =
  s.enumOf<StateAsnAssociation>(StateAsnAssociation);
