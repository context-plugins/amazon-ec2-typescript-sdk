import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway policy table association. */
export const StateTransitGatewayPolicyTableAssociation = {
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
} as const;
export type StateTransitGatewayPolicyTableAssociation =
  | (typeof StateTransitGatewayPolicyTableAssociation)[keyof typeof StateTransitGatewayPolicyTableAssociation]
  | (string & {});

export const stateTransitGatewayPolicyTableAssociationSchema: EnumSchema<StateTransitGatewayPolicyTableAssociation> =
  s.enumOf<StateTransitGatewayPolicyTableAssociation>(StateTransitGatewayPolicyTableAssociation);
