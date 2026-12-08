import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The association's state. */
export const StateSecurityGroupVpcAssociation = {
  Associating: "associating",
  Associated: "associated",
  AssociationFailed: "association-failed",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  DisassociationFailed: "disassociation-failed",
} as const;
export type StateSecurityGroupVpcAssociation =
  | (typeof StateSecurityGroupVpcAssociation)[keyof typeof StateSecurityGroupVpcAssociation]
  | (string & {});

export const stateSecurityGroupVpcAssociationSchema: EnumSchema<StateSecurityGroupVpcAssociation> =
  s.enumOf<StateSecurityGroupVpcAssociation>(StateSecurityGroupVpcAssociation);
