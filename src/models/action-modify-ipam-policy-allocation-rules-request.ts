import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPolicyAllocationRuleRequestSchema,
  type IpamPolicyAllocationRuleRequest,
} from "./ipam-policy-allocation-rule-request.js";
import { resourceTypeRdsSchema, type ResourceTypeRds } from "./resource-type-rds.js";

export type ActionModifyIpamPolicyAllocationRulesRequest = {
  /** @default "ModifyIpamPolicyAllocationRules" */
  action?: "ModifyIpamPolicyAllocationRules";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM policy whose allocation rules you want to modify. */
  ipamPolicyId: string;
  /** The locale for which to modify the allocation rules. */
  locale: string;
  /**
   * The resource type for which to modify the allocation rules. The Amazon Web Services service or
   * resource type that can use IP addresses through IPAM policies. Supported services and resource
   * types include: Elastic IP addresses
   */
  resourceType: ResourceTypeRds;
  /**
   * The new allocation rules to apply to the IPAM policy. Allocation rules are optional
   * configurations within an IPAM policy that map Amazon Web Services resource types to specific
   * IPAM pools. If no rules are defined, the resource types default to using Amazon-provided IP
   * addresses.
   */
  allocationRules?: IpamPolicyAllocationRuleRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamPolicyAllocationRulesRequestSchema: Schema<ActionModifyIpamPolicyAllocationRulesRequest> =
  s.object<ActionModifyIpamPolicyAllocationRulesRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpamPolicyAllocationRules"), "ModifyIpamPolicyAllocationRules"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPolicyId: s.string(),
      locale: s.string(),
      resourceType: resourceTypeRdsSchema,
      allocationRules: s.optional(s.array(s.lazy(() => ipamPolicyAllocationRuleRequestSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPolicyId: "IpamPolicyId",
        locale: "Locale",
        resourceType: "ResourceType",
        allocationRules: "AllocationRules",
      },
    },
    { additionalProperties: s.json() },
  );
