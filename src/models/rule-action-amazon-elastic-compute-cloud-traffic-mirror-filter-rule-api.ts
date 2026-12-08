import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to take on the filtered traffic. */
export const RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi = {
  Accept: "accept",
  Reject: "reject",
} as const;
export type RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi =
  | (typeof RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi)[keyof typeof RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi]
  | (string & {});

export const ruleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema: EnumSchema<RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi> =
  s.enumOf<RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi>(
    RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
  );
