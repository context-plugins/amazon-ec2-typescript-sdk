import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamPoliciesRequest = {
  /** @default "DescribeIpamPolicies" */
  action?: "DescribeIpamPolicies";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** One or more filters for the IPAM policy description. */
  filters?: Filter[];
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The IDs of the IPAM policies to describe. */
  ipamPolicyIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamPoliciesRequestSchema: Schema<ActionDescribeIpamPoliciesRequest> =
  s.object<ActionDescribeIpamPoliciesRequest>(
    {
      action: s.defaulted(s.literal("DescribeIpamPolicies"), "DescribeIpamPolicies"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      ipamPolicyIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        ipamPolicyIds: "IpamPolicyIds",
      },
    },
    { additionalProperties: s.json() },
  );
