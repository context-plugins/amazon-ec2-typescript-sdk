import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRequestPolicyRuleMetaDataSchema,
  type TransitGatewayRequestPolicyRuleMetaData,
} from "./transit-gateway-request-policy-rule-meta-data.js";

export type TransitGatewayRequestPolicyRule = {
  /** The source CIDR block for the policy rule. */
  sourceCidrBlock?: string;
  /**
   * The source port or port range for the policy rule. You can specify a port range only when
   * Protocol is 6 (TCP) or 17 (UDP); for all other protocols, this value must be *.
   */
  sourcePortRange?: string;
  /** The destination CIDR block for the policy rule. */
  destinationCidrBlock?: string;
  /**
   * The destination port or port range for the policy rule. You can specify a port range only when
   * Protocol is 6 (TCP) or 17 (UDP); for all other protocols, this value must be *.
   */
  destinationPortRange?: string;
  /**
   * The protocol for the policy rule. Valid values are 1 (ICMP), 6 (TCP), 17 (UDP), 47 (GRE), or *
   * for all protocols.
   */
  protocol?: string;
  metaData?: TransitGatewayRequestPolicyRuleMetaData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRequestPolicyRuleSchema: Schema<TransitGatewayRequestPolicyRule> =
  s.object<TransitGatewayRequestPolicyRule>(
    {
      sourceCidrBlock: s.optional(s.string()),
      sourcePortRange: s.optional(s.string()),
      destinationCidrBlock: s.optional(s.string()),
      destinationPortRange: s.optional(s.string()),
      protocol: s.optional(s.string()),
      metaData: s.optional(s.lazy(() => transitGatewayRequestPolicyRuleMetaDataSchema)),
      _keysMap: {
        sourceCidrBlock: "SourceCidrBlock",
        sourcePortRange: "SourcePortRange",
        destinationCidrBlock: "DestinationCidrBlock",
        destinationPortRange: "DestinationPortRange",
        protocol: "Protocol",
        metaData: "MetaData",
      },
    },
    { additionalProperties: s.json() },
  );
