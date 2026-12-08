import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleActionTrafficMirrorFilterRuleSchema,
  type RuleActionTrafficMirrorFilterRule,
} from "./rule-action-traffic-mirror-filter-rule.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  trafficDirectionTrafficMirrorFilterRuleSchema,
  type TrafficDirectionTrafficMirrorFilterRule,
} from "./traffic-direction-traffic-mirror-filter-rule.js";
import { trafficMirrorPortRangeSchema, type TrafficMirrorPortRange } from "./traffic-mirror-port-range.js";

export type TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi = {
  /** The ID of the Traffic Mirror rule. */
  trafficMirrorFilterRuleId?: string;
  /** The ID of the Traffic Mirror filter that the rule is associated with. */
  trafficMirrorFilterId?: string;
  /** The traffic direction assigned to the Traffic Mirror rule. */
  trafficDirection?: TrafficDirectionTrafficMirrorFilterRule;
  /** The rule number of the Traffic Mirror rule. */
  ruleNumber?: number;
  /** The action assigned to the Traffic Mirror rule. */
  ruleAction?: RuleActionTrafficMirrorFilterRule;
  /** The protocol assigned to the Traffic Mirror rule. */
  protocol?: number;
  destinationPortRange?: TrafficMirrorPortRange;
  sourcePortRange?: TrafficMirrorPortRange;
  /** The destination CIDR block assigned to the Traffic Mirror rule. */
  destinationCidrBlock?: string;
  /** The source CIDR block assigned to the Traffic Mirror rule. */
  sourceCidrBlock?: string;
  /** The description of the Traffic Mirror rule. */
  description?: string;
  /** Tags on Traffic Mirroring filter rules. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema: Schema<TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi> =
  s.object<TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi>(
    {
      trafficMirrorFilterRuleId: s.optional(s.string()),
      trafficMirrorFilterId: s.optional(s.string()),
      trafficDirection: s.optional(s.lazy(() => trafficDirectionTrafficMirrorFilterRuleSchema)),
      ruleNumber: s.optional(s.int()),
      ruleAction: s.optional(s.lazy(() => ruleActionTrafficMirrorFilterRuleSchema)),
      protocol: s.optional(s.int()),
      destinationPortRange: s.optional(s.lazy(() => trafficMirrorPortRangeSchema)),
      sourcePortRange: s.optional(s.lazy(() => trafficMirrorPortRangeSchema)),
      destinationCidrBlock: s.optional(s.string()),
      sourceCidrBlock: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        trafficMirrorFilterRuleId: "TrafficMirrorFilterRuleId",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        trafficDirection: "TrafficDirection",
        ruleNumber: "RuleNumber",
        ruleAction: "RuleAction",
        protocol: "Protocol",
        destinationPortRange: "DestinationPortRange",
        sourcePortRange: "SourcePortRange",
        destinationCidrBlock: "DestinationCidrBlock",
        sourceCidrBlock: "SourceCidrBlock",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
