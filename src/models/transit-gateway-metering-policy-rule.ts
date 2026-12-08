import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRuleSchema,
  type DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule,
} from "./destination-transit-gateway-attachment-type-transit-gateway-metering-policy-rule.js";
import {
  sourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRuleSchema,
  type SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule,
} from "./source-transit-gateway-attachment-type-transit-gateway-metering-policy-rule.js";

export type TransitGatewayMeteringPolicyRule = {
  /** The ID of the source transit gateway attachment. */
  sourceTransitGatewayAttachmentId?: string;
  /**
   * The type of the source transit gateway attachment. Note that the tgw-peering resource type has
   * been deprecated. To configure metering policies for Connect, use the transport attachment type.
   */
  sourceTransitGatewayAttachmentType?: SourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule;
  /** The source CIDR block for the rule. */
  sourceCidrBlock?: string;
  /** The source port range for the rule. */
  sourcePortRange?: string;
  /** The ID of the destination transit gateway attachment. */
  destinationTransitGatewayAttachmentId?: string;
  /**
   * The type of the destination transit gateway attachment. Note that the tgw-peering resource type
   * has been deprecated. To configure metering policies for Connect, use the transport attachment
   * type.
   */
  destinationTransitGatewayAttachmentType?: DestinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRule;
  /** The destination CIDR block for the rule. */
  destinationCidrBlock?: string;
  /** The destination port range for the rule. */
  destinationPortRange?: string;
  /** The protocol for the rule (1, 6, 17, etc.). */
  protocol?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMeteringPolicyRuleSchema: Schema<TransitGatewayMeteringPolicyRule> =
  s.object<TransitGatewayMeteringPolicyRule>(
    {
      sourceTransitGatewayAttachmentId: s.optional(s.string()),
      sourceTransitGatewayAttachmentType: s.optional(
        s.lazy(() => sourceTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRuleSchema),
      ),
      sourceCidrBlock: s.optional(s.string()),
      sourcePortRange: s.optional(s.string()),
      destinationTransitGatewayAttachmentId: s.optional(s.string()),
      destinationTransitGatewayAttachmentType: s.optional(
        s.lazy(() => destinationTransitGatewayAttachmentTypeTransitGatewayMeteringPolicyRuleSchema),
      ),
      destinationCidrBlock: s.optional(s.string()),
      destinationPortRange: s.optional(s.string()),
      protocol: s.optional(s.string()),
      _keysMap: {
        sourceTransitGatewayAttachmentId: "SourceTransitGatewayAttachmentId",
        sourceTransitGatewayAttachmentType: "SourceTransitGatewayAttachmentType",
        sourceCidrBlock: "SourceCidrBlock",
        sourcePortRange: "SourcePortRange",
        destinationTransitGatewayAttachmentId: "DestinationTransitGatewayAttachmentId",
        destinationTransitGatewayAttachmentType: "DestinationTransitGatewayAttachmentType",
        destinationCidrBlock: "DestinationCidrBlock",
        destinationPortRange: "DestinationPortRange",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
