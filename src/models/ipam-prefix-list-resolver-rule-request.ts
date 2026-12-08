import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverRuleConditionRequestSchema,
  type IpamPrefixListResolverRuleConditionRequest,
} from "./ipam-prefix-list-resolver-rule-condition-request.js";
import {
  resourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApiSchema,
  type ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi,
} from "./resource-type-amazon-elastic-compute-cloud-ipam-prefix-list-resolver-api.js";
import { ruleTypeSchema, type RuleType } from "./rule-type.js";

export type IpamPrefixListResolverRuleRequest = {
  /**
   * The type of CIDR selection rule. Valid values include include for selecting CIDRs that match
   * the conditions, and exclude for excluding CIDRs that match the conditions.
   */
  ruleType: RuleType;
  /** A fixed list of CIDRs that do not change (like a manual list replicated across Regions). */
  staticCidr?: string;
  /**
   * The ID of the IPAM scope from which to select CIDRs. This determines whether to select from
   * public or private IP address space.
   */
  ipamScopeId?: string;
  /** For rules of type ipam-resource-cidr, this is the resource type. */
  resourceType?: ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi;
  /**
   * The conditions that determine which CIDRs are selected by this rule. Conditions specify
   * criteria such as resource type, tags, account IDs, and Regions.
   */
  conditions?: IpamPrefixListResolverRuleConditionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPrefixListResolverRuleRequestSchema: Schema<IpamPrefixListResolverRuleRequest> =
  s.object<IpamPrefixListResolverRuleRequest>(
    {
      ruleType: ruleTypeSchema,
      staticCidr: s.optional(s.string()),
      ipamScopeId: s.optional(s.string()),
      resourceType: s.optional(
        s.lazy(() => resourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApiSchema),
      ),
      conditions: s.optional(s.array(s.lazy(() => ipamPrefixListResolverRuleConditionRequestSchema))),
      _keysMap: {
        ruleType: "RuleType",
        staticCidr: "StaticCidr",
        ipamScopeId: "IpamScopeId",
        resourceType: "ResourceType",
        conditions: "Conditions",
      },
    },
    { additionalProperties: s.json() },
  );
