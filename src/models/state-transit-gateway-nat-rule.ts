import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the NAT gateway rule. The possible values are: pending - The transit gateway is
 * applying a change to the rule. activated - The rule is in effect because NAT gateway support is
 * enabled for the attachment. deactivated - The rule isn't in effect because NAT gateway support is
 * disabled for the attachment.
 */
export const StateTransitGatewayNatRule = {
  Pending: "pending",
  Activated: "activated",
  Deactivated: "deactivated",
  Deleting: "deleting",
} as const;
export type StateTransitGatewayNatRule =
  | (typeof StateTransitGatewayNatRule)[keyof typeof StateTransitGatewayNatRule]
  | (string & {});

export const stateTransitGatewayNatRuleSchema: EnumSchema<StateTransitGatewayNatRule> =
  s.enumOf<StateTransitGatewayNatRule>(StateTransitGatewayNatRule);
