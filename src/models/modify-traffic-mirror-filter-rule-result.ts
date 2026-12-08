import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
  type TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
} from "./traffic-mirror-filter-rule-amazon-elastic-compute-cloud-traffic-mirror-filter-rule-api.js";

export type ModifyTrafficMirrorFilterRuleResult = {
  trafficMirrorFilterRule?: TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTrafficMirrorFilterRuleResultSchema: Schema<ModifyTrafficMirrorFilterRuleResult> =
  s.object<ModifyTrafficMirrorFilterRuleResult>(
    {
      trafficMirrorFilterRule: s.optional(
        s.lazy(() => trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema),
      ),
      _keysMap: {
        trafficMirrorFilterRule: "TrafficMirrorFilterRule",
      },
    },
    { additionalProperties: s.json() },
  );
