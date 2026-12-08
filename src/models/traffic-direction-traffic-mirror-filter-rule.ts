import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The traffic direction assigned to the Traffic Mirror rule. */
export const TrafficDirectionTrafficMirrorFilterRule = {
  Ingress: "ingress",
  Egress: "egress",
} as const;
export type TrafficDirectionTrafficMirrorFilterRule =
  | (typeof TrafficDirectionTrafficMirrorFilterRule)[keyof typeof TrafficDirectionTrafficMirrorFilterRule]
  | (string & {});

export const trafficDirectionTrafficMirrorFilterRuleSchema: EnumSchema<TrafficDirectionTrafficMirrorFilterRule> =
  s.enumOf<TrafficDirectionTrafficMirrorFilterRule>(TrafficDirectionTrafficMirrorFilterRule);
