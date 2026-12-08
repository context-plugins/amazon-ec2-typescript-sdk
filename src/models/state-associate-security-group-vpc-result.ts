import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the association. */
export const StateAssociateSecurityGroupVpcResult = {
  Associating: "associating",
  Associated: "associated",
  AssociationFailed: "association-failed",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  DisassociationFailed: "disassociation-failed",
} as const;
export type StateAssociateSecurityGroupVpcResult =
  | (typeof StateAssociateSecurityGroupVpcResult)[keyof typeof StateAssociateSecurityGroupVpcResult]
  | (string & {});

export const stateAssociateSecurityGroupVpcResultSchema: EnumSchema<StateAssociateSecurityGroupVpcResult> =
  s.enumOf<StateAssociateSecurityGroupVpcResult>(StateAssociateSecurityGroupVpcResult);
