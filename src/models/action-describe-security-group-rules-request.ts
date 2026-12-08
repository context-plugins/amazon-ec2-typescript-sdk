import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSecurityGroupRulesRequest = {
  /** @default "DescribeSecurityGroupRules" */
  action?: "DescribeSecurityGroupRules";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * One or more filters. group-id - The ID of the security group. security-group-rule-id - The ID
   * of the security group rule. tag: - The key/value combination of a tag assigned to the resource.
   * Use the tag key in the filter name and the tag value as the filter value. For example, to find
   * all resources that have a tag with the key Owner and the value TeamA, specify tag:Owner for the
   * filter name and TeamA for the filter value.
   */
  filters?: Filter[];
  /** The IDs of the security group rules. */
  securityGroupRuleIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. This value can be between 5 and 1000. If
   * this parameter is not specified, then all items are returned. For more information, see
   * Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSecurityGroupRulesRequestSchema: Schema<ActionDescribeSecurityGroupRulesRequest> =
  s.object<ActionDescribeSecurityGroupRulesRequest>(
    {
      action: s.defaulted(s.literal("DescribeSecurityGroupRules"), "DescribeSecurityGroupRules"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      securityGroupRuleIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        securityGroupRuleIds: "SecurityGroupRuleIds",
        dryRun: "DryRun",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
