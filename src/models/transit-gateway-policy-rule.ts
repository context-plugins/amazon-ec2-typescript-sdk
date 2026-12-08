import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyRuleMetaDataSchema,
  type TransitGatewayPolicyRuleMetaData,
} from "./transit-gateway-policy-rule-meta-data.js";

export type TransitGatewayPolicyRule = {
  /** The source CIDR block for the transit gateway policy rule. */
  sourceCidrBlock?: string;
  /** The source port or port range for the transit gateway policy rule. */
  sourcePortRange?: string;
  /** The destination CIDR block for the transit gateway policy rule. */
  destinationCidrBlock?: string;
  /** The destination port or port range for the transit gateway policy rule. */
  destinationPortRange?: string;
  /** The protocol used by the transit gateway policy rule. */
  protocol?: string;
  metaData?: TransitGatewayPolicyRuleMetaData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPolicyRuleSchema: Schema<TransitGatewayPolicyRule> =
  s.object<TransitGatewayPolicyRule>(
    {
      sourceCidrBlock: s.optional(s.string()),
      sourcePortRange: s.optional(s.string()),
      destinationCidrBlock: s.optional(s.string()),
      destinationPortRange: s.optional(s.string()),
      protocol: s.optional(s.string()),
      metaData: s.optional(s.lazy(() => transitGatewayPolicyRuleMetaDataSchema)),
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
