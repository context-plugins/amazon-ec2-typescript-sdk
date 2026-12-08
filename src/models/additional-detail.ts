import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisComponentSchema, type AnalysisComponent } from "./analysis-component.js";
import {
  ruleGroupRuleOptionsPairSchema,
  type RuleGroupRuleOptionsPair,
} from "./rule-group-rule-options-pair.js";
import { ruleGroupTypePairSchema, type RuleGroupTypePair } from "./rule-group-type-pair.js";
import { ruleOptionSchema, type RuleOption } from "./rule-option.js";

export type AdditionalDetail = {
  /** The additional detail code. */
  additionalDetailType?: string;
  component?: AnalysisComponent;
  vpcEndpointService?: AnalysisComponent;
  /** The rule options. */
  ruleOptions?: RuleOption[];
  /** The rule group type. */
  ruleGroupTypePairs?: RuleGroupTypePair[];
  /** The rule options. */
  ruleGroupRuleOptionsPairs?: RuleGroupRuleOptionsPair[];
  /** The name of the VPC endpoint service. */
  serviceName?: string;
  /** The load balancers. */
  loadBalancers?: AnalysisComponent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalDetailSchema: Schema<AdditionalDetail> = s.object<AdditionalDetail>(
  {
    additionalDetailType: s.optional(s.string()),
    component: s.optional(s.lazy(() => analysisComponentSchema)),
    vpcEndpointService: s.optional(s.lazy(() => analysisComponentSchema)),
    ruleOptions: s.optional(s.array(s.lazy(() => ruleOptionSchema))),
    ruleGroupTypePairs: s.optional(s.array(s.lazy(() => ruleGroupTypePairSchema))),
    ruleGroupRuleOptionsPairs: s.optional(s.array(s.lazy(() => ruleGroupRuleOptionsPairSchema))),
    serviceName: s.optional(s.string()),
    loadBalancers: s.optional(s.array(s.lazy(() => analysisComponentSchema))),
    _keysMap: {
      additionalDetailType: "AdditionalDetailType",
      component: "Component",
      vpcEndpointService: "VpcEndpointService",
      ruleOptions: "RuleOptions",
      ruleGroupTypePairs: "RuleGroupTypePairs",
      ruleGroupRuleOptionsPairs: "RuleGroupRuleOptionsPairs",
      serviceName: "ServiceName",
      loadBalancers: "LoadBalancers",
    },
  },
  { additionalProperties: s.json() },
);
