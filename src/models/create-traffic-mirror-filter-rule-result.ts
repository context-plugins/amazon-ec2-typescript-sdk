import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
  type TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
} from "./traffic-mirror-filter-rule-amazon-elastic-compute-cloud-traffic-mirror-filter-rule-api.js";

export type CreateTrafficMirrorFilterRuleResult = {
  trafficMirrorFilterRule?: TrafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApi;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrafficMirrorFilterRuleResultSchema: Schema<CreateTrafficMirrorFilterRuleResult> =
  s.object<CreateTrafficMirrorFilterRuleResult>(
    {
      trafficMirrorFilterRule: s.optional(
        s.lazy(() => trafficMirrorFilterRuleAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema),
      ),
      clientToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorFilterRule: "TrafficMirrorFilterRule",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
