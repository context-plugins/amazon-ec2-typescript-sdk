import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { resourceTypeAlbSchema, type ResourceTypeAlb } from "./resource-type-alb.js";

export type ActionGetIpamPolicyAllocationRulesRequest = {
  /** @default "GetIpamPolicyAllocationRules" */
  action?: "GetIpamPolicyAllocationRules";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM policy for which to get allocation rules. */
  ipamPolicyId: string;
  /** One or more filters for the allocation rules. */
  filters?: Filter[];
  /** The locale for which to get the allocation rules. */
  locale?: string;
  /**
   * The resource type for which to get the allocation rules. The Amazon Web Services service or
   * resource type that can use IP addresses through IPAM policies. Supported services and resource
   * types include: Elastic IP addresses
   */
  resourceType?: ResourceTypeAlb;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamPolicyAllocationRulesRequestSchema: Schema<ActionGetIpamPolicyAllocationRulesRequest> =
  s.object<ActionGetIpamPolicyAllocationRulesRequest>(
    {
      action: s.defaulted(s.literal("GetIpamPolicyAllocationRules"), "GetIpamPolicyAllocationRules"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPolicyId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      locale: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeAlbSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPolicyId: "IpamPolicyId",
        filters: "Filters",
        locale: "Locale",
        resourceType: "ResourceType",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
