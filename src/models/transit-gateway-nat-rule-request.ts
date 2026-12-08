import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayNatRuleRequest = {
  /**
   * The rule number. Valid values are 1 to 32766. Each rule number must be unique within the
   * request.
   */
  ruleNumber?: number;
  /**
   * The IPv4 CIDR block of the source addresses to translate. The CIDR block can't overlap the
   * multicast range (224.0.0.0/4) or the link-local range (169.254.0.0/16).
   */
  matchSourceCidr?: string;
  /**
   * The IPv4 CIDR block to translate the source addresses to. The CIDR block must be in a private
   * (RFC 1918) or shared address space (RFC 6598) range, and must have the same prefix length as
   * MatchSourceCidr. The CIDR blocks in the rules for an attachment can't overlap each other.
   */
  natCidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayNatRuleRequestSchema: Schema<TransitGatewayNatRuleRequest> =
  s.object<TransitGatewayNatRuleRequest>(
    {
      ruleNumber: s.optional(s.int()),
      matchSourceCidr: s.optional(s.string()),
      natCidr: s.optional(s.string()),
      _keysMap: {
        ruleNumber: "RuleNumber",
        matchSourceCidr: "MatchSourceCidr",
        natCidr: "NatCidr",
      },
    },
    { additionalProperties: s.json() },
  );
