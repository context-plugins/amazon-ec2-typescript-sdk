import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstanceTopologyRequest = {
  /** @default "DescribeInstanceTopology" */
  action?: "DescribeInstanceTopology";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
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
   * another request with the token returned in the output. For more information, see Pagination.
   * You can't specify this parameter and the instance IDs parameter in the same request. Default:
   * 20
   */
  maxResults?: number;
  /**
   * The instance IDs. Default: Describes all your instances. Constraints: Maximum 100 explicitly
   * specified instance IDs.
   */
  instanceIds?: string[];
  /**
   * The name of the placement group that each instance is in. Constraints: Maximum 100 explicitly
   * specified placement group names.
   */
  groupNames?: string[];
  /**
   * The filters. availability-zone - The name of the Availability Zone (for example, us-west-2a) or
   * Local Zone (for example, us-west-2-lax-1b) that the instance is in. instance-type - The
   * instance type (for example, p4d.24xlarge) or instance family (for example, p4d*). You can use
   * the * wildcard to match zero or more characters, or the ? wildcard to match zero or one
   * character. zone-id - The ID of the Availability Zone (for example, usw2-az2) or Local Zone (for
   * example, usw2-lax1-az1) that the instance is in.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceTopologyRequestSchema: Schema<ActionDescribeInstanceTopologyRequest> =
  s.object<ActionDescribeInstanceTopologyRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceTopology"), "DescribeInstanceTopology"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      instanceIds: s.optional(s.array(s.string())),
      groupNames: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        instanceIds: "InstanceIds",
        groupNames: "GroupNames",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
