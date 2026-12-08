import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSecurityGroupsRequest = {
  /** @default "DescribeSecurityGroups" */
  action?: "DescribeSecurityGroups";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IDs of the security groups. Required for security groups in a nondefault VPC. Default:
   * Describes all of your security groups.
   */
  groupIds?: string[];
  /**
   * [Default VPC] The names of the security groups. You can specify either the security group name
   * or the security group ID. Default: Describes all of your security groups.
   */
  groupNames?: string[];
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
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. If using multiple filters for rules, the results include security groups for which
   * any combination of rules - not necessarily a single rule - match all filters. description - The
   * description of the security group. egress.ip-permission.cidr - An IPv4 CIDR block for an
   * outbound security group rule. egress.ip-permission.from-port - For an outbound rule, the start
   * of port range for the TCP and UDP protocols, or an ICMP type number.
   * egress.ip-permission.group-id - The ID of a security group that has been referenced in an
   * outbound security group rule. egress.ip-permission.group-name - T
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSecurityGroupsRequestSchema: Schema<ActionDescribeSecurityGroupsRequest> =
  s.object<ActionDescribeSecurityGroupsRequest>(
    {
      action: s.defaulted(s.literal("DescribeSecurityGroups"), "DescribeSecurityGroups"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      groupIds: s.optional(s.array(s.string())),
      groupNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupIds: "GroupIds",
        groupNames: "GroupNames",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
