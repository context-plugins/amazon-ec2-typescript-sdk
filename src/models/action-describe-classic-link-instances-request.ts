import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeClassicLinkInstancesRequest = {
  /** @default "DescribeClassicLinkInstances" */
  action?: "DescribeClassicLinkInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The instance IDs. Must be instances linked to a VPC through ClassicLink. */
  instanceIds?: string[];
  /**
   * The filters. group-id - The ID of a VPC security group that's associated with the instance.
   * instance-id - The ID of the instance. tag - The key/value combination of a tag assigned to the
   * resource. Use the tag key in the filter name and the tag value as the filter value. For
   * example, to find all resources that have a tag with the key Owner and the value TeamA, specify
   * tag:Owner for the filter name and TeamA for the filter value. tag-key - The key of a tag
   * assigned to the resource. Use this filter to find all resources assigned a tag with a specific
   * key, regardless of the tag value. vpc-id - The
   */
  filters?: Filter[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   * Constraint: If the value is greater than 1000, we return only 1000 items.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeClassicLinkInstancesRequestSchema: Schema<ActionDescribeClassicLinkInstancesRequest> =
  s.object<ActionDescribeClassicLinkInstancesRequest>(
    {
      action: s.defaulted(s.literal("DescribeClassicLinkInstances"), "DescribeClassicLinkInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceIds: "InstanceIds",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
