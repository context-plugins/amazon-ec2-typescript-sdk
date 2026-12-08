import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
  type TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
} from "./traffic-mirror-filter-rule-amazon-elastic-compute-cloud-traffic-mirror-filter-rule-api.js";

export type DescribeTrafficMirrorFilterRulesResult = {
  /** Traffic mirror rules. */
  trafficMirrorFilterRules?: TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi[];
  /**
   * The token to use to retrieve the next page of results. The value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrafficMirrorFilterRulesResultSchema: Schema<DescribeTrafficMirrorFilterRulesResult> =
  s.object<DescribeTrafficMirrorFilterRulesResult>(
    {
      trafficMirrorFilterRules: s.optional(
        s.array(
          s.lazy(() => trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema),
        ),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorFilterRules: "TrafficMirrorFilterRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
