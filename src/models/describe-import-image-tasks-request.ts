import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeImportImageTasksRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Filter tasks using the task-state filter and one of the following values: active, completed,
   * deleting, or deleted.
   */
  filters?: Filter[];
  /** The IDs of the import image tasks. */
  importTaskIds?: string[];
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** A token that indicates the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportImageTasksRequestSchema: Schema<DescribeImportImageTasksRequest> =
  s.object<DescribeImportImageTasksRequest>(
    {
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      importTaskIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        filters: "Filters",
        importTaskIds: "ImportTaskIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
