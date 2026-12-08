import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPolicyAllocationRuleSchema,
  type IpamPolicyAllocationRule,
} from "./ipam-policy-allocation-rule.js";
import {
  resourceTypeIpamPolicyDocumentSchema,
  type ResourceTypeIpamPolicyDocument,
} from "./resource-type-ipam-policy-document.js";

export type IpamPolicyDocument = {
  /** The ID of the IPAM policy. */
  ipamPolicyId?: string;
  /** The locale of the IPAM policy document. */
  locale?: string;
  /**
   * The resource type of the IPAM policy document. The Amazon Web Services service or resource type
   * that can use IP addresses through IPAM policies. Supported services and resource types include:
   * Elastic IP addresses
   */
  resourceType?: ResourceTypeIpamPolicyDocument;
  /**
   * The allocation rules in the IPAM policy document. Allocation rules are optional configurations
   * within an IPAM policy that map Amazon Web Services resource types to specific IPAM pools. If no
   * rules are defined, the resource types default to using Amazon-provided IP addresses.
   */
  allocationRules?: IpamPolicyAllocationRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPolicyDocumentSchema: Schema<IpamPolicyDocument> = s.object<IpamPolicyDocument>(
  {
    ipamPolicyId: s.optional(s.string()),
    locale: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeIpamPolicyDocumentSchema)),
    allocationRules: s.optional(s.array(s.lazy(() => ipamPolicyAllocationRuleSchema))),
    _keysMap: {
      ipamPolicyId: "IpamPolicyId",
      locale: "Locale",
      resourceType: "ResourceType",
      allocationRules: "AllocationRules",
    },
  },
  { additionalProperties: s.json() },
);
