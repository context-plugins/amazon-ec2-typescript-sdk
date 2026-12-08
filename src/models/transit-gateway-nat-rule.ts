import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTransitGatewayNatRuleSchema,
  type StateTransitGatewayNatRule,
} from "./state-transit-gateway-nat-rule.js";

export type TransitGatewayNatRule = {
  /** The rule number. */
  ruleNumber?: number;
  /** The IPv4 CIDR block of the source addresses to translate. */
  matchSourceCidr?: string;
  /** The IPv4 CIDR block that the transit gateway translates the source addresses to. */
  natCidr?: string;
  /**
   * The state of the NAT gateway rule. The possible values are: pending - The transit gateway is
   * applying a change to the rule. activated - The rule is in effect because NAT gateway support is
   * enabled for the attachment. deactivated - The rule isn't in effect because NAT gateway support
   * is disabled for the attachment.
   */
  state?: StateTransitGatewayNatRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayNatRuleSchema: Schema<TransitGatewayNatRule> = s.object<TransitGatewayNatRule>(
  {
    ruleNumber: s.optional(s.int()),
    matchSourceCidr: s.optional(s.string()),
    natCidr: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateTransitGatewayNatRuleSchema)),
    _keysMap: {
      ruleNumber: "RuleNumber",
      matchSourceCidr: "MatchSourceCidr",
      natCidr: "NatCidr",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
