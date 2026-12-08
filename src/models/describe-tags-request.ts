import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeTagsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. key - The tag key. resource-id - The ID of the resource. resource-type - The
   * resource type. For a list of possible values, see TagSpecification. tag: - The key/value
   * combination of the tag. For example, specify "tag:Owner" for the filter name and "TeamA" for
   * the filter value to find resources with the tag "Owner=TeamA". value - The tag value.
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. This value can be between 5 and 1000.
   * To get the next page of items, make another request with the token returned in the output. For
   * more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTagsRequestSchema: Schema<DescribeTagsRequest> = s.object<DescribeTagsRequest>(
  {
    dryRun: s.optional(s.boolean()),
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      dryRun: "DryRun",
      filters: "Filters",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
