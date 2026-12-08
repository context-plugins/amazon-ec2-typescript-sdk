import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the disassociation. */
export const StateDisassociateSecurityGroupVpcResult = {
  Associating: "associating",
  Associated: "associated",
  AssociationFailed: "association-failed",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  DisassociationFailed: "disassociation-failed",
} as const;
export type StateDisassociateSecurityGroupVpcResult =
  | (typeof StateDisassociateSecurityGroupVpcResult)[keyof typeof StateDisassociateSecurityGroupVpcResult]
  | (string & {});

export const stateDisassociateSecurityGroupVpcResultSchema: EnumSchema<StateDisassociateSecurityGroupVpcResult> =
  s.enumOf<StateDisassociateSecurityGroupVpcResult>(StateDisassociateSecurityGroupVpcResult);
