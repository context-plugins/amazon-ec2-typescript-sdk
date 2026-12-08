import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeStoreImageTasksRequest = {
  /** The AMI IDs for which to show progress. Up to 20 AMI IDs can be included in a request. */
  imageIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. task-state - Returns tasks in a certain state (InProgress | Completed | Failed)
   * bucket - Returns task information for tasks that targeted a specific bucket. For the filter
   * value, specify the bucket name. When you specify the ImageIds parameter, any filters that you
   * specify are ignored. To use the filters, you must remove the ImageIds parameter.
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
   * You cannot specify this parameter and the ImageIds parameter in the same call.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStoreImageTasksRequestSchema: Schema<DescribeStoreImageTasksRequest> =
  s.object<DescribeStoreImageTasksRequest>(
    {
      imageIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        imageIds: "ImageIds",
        dryRun: "DryRun",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
