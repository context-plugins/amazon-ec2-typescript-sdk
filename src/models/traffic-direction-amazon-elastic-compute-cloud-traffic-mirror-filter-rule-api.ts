import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of traffic. */
export const TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi = {
  Ingress: "ingress",
  Egress: "egress",
} as const;
export type TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi =
  | (typeof TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi)[keyof typeof TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi]
  | (string & {});

export const trafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema: EnumSchema<TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi> =
  s.enumOf<TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi>(
    TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
  );
