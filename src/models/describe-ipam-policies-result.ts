import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPolicySchema, type IpamPolicy } from "./ipam-policy.js";

export type DescribeIpamPoliciesResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /**
   * Information about the IPAM policies. An IPAM policy is a set of rules that define how public
   * IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources. Each rule maps
   * an Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A
   * single policy can have multiple rules and be applied to multiple Amazon Web Services Regions.
   * If the IPAM pool run out of addresses then the services fallback to Amazon-provided IP
   * addresses. A policy can be applied to an individual Amazon Web Services account or an entity
   * within Amazon Web Services Organizations.
   */
  ipamPolicies?: IpamPolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamPoliciesResultSchema: Schema<DescribeIpamPoliciesResult> =
  s.object<DescribeIpamPoliciesResult>(
    {
      nextToken: s.optional(s.string()),
      ipamPolicies: s.optional(s.array(s.lazy(() => ipamPolicySchema))),
      _keysMap: {
        nextToken: "NextToken",
        ipamPolicies: "IpamPolicies",
      },
    },
    { additionalProperties: s.json() },
  );
