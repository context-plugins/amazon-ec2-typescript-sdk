import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type AnalysisSecurityGroupRule = {
  /** The IPv4 address range, in CIDR notation. */
  cidr?: string;
  /** The direction. The following are the possible values: egress ingress */
  direction?: string;
  /** The security group ID. */
  securityGroupId?: string;
  portRange?: PortRange;
  /** The prefix list ID. */
  prefixListId?: string;
  /** The protocol name. */
  protocol?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisSecurityGroupRuleSchema: Schema<AnalysisSecurityGroupRule> =
  s.object<AnalysisSecurityGroupRule>(
    {
      cidr: s.optional(s.string()),
      direction: s.optional(s.string()),
      securityGroupId: s.optional(s.string()),
      portRange: s.optional(s.lazy(() => portRangeSchema)),
      prefixListId: s.optional(s.string()),
      protocol: s.optional(s.string()),
      _keysMap: {
        cidr: "Cidr",
        direction: "Direction",
        securityGroupId: "SecurityGroupId",
        portRange: "PortRange",
        prefixListId: "PrefixListId",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
