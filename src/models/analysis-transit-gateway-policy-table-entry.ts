import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type AnalysisTransitGatewayPolicyTableEntry = {
  /**
   * The rule number for the policy table entry. Entries are evaluated in ascending order of rule
   * number.
   */
  ruleNumber?: number;
  /** The protocol number. A value of -1 means that the entry matches all protocols. */
  protocol?: string;
  /** The source CIDR block. If this value is not present, the entry matches any source address. */
  sourceCidr?: string;
  /**
   * The destination CIDR block. If this value is not present, the entry matches any destination
   * address.
   */
  destinationCidr?: string;
  sourcePortRange?: PortRange;
  destinationPortRange?: PortRange;
  /** The ID of the transit gateway route table to which the entry routes matching traffic. */
  targetRouteTableId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTransitGatewayPolicyTableEntrySchema: Schema<AnalysisTransitGatewayPolicyTableEntry> =
  s.object<AnalysisTransitGatewayPolicyTableEntry>(
    {
      ruleNumber: s.optional(s.int()),
      protocol: s.optional(s.string()),
      sourceCidr: s.optional(s.string()),
      destinationCidr: s.optional(s.string()),
      sourcePortRange: s.optional(s.lazy(() => portRangeSchema)),
      destinationPortRange: s.optional(s.lazy(() => portRangeSchema)),
      targetRouteTableId: s.optional(s.string()),
      _keysMap: {
        ruleNumber: "RuleNumber",
        protocol: "Protocol",
        sourceCidr: "SourceCidr",
        destinationCidr: "DestinationCidr",
        sourcePortRange: "SourcePortRange",
        destinationPortRange: "DestinationPortRange",
        targetRouteTableId: "TargetRouteTableId",
      },
    },
    { additionalProperties: s.json() },
  );
