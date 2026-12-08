import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeImportSnapshotTasksRequest = {
  /** @default "DescribeImportSnapshotTasks" */
  action?: "DescribeImportSnapshotTasks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The filters. */
  filters?: Filter[];
  /** A list of import snapshot task IDs. */
  importTaskIds?: string[];
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value.
   */
  maxResults?: number;
  /** A token that indicates the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeImportSnapshotTasksRequestSchema: Schema<ActionDescribeImportSnapshotTasksRequest> =
  s.object<ActionDescribeImportSnapshotTasksRequest>(
    {
      action: s.defaulted(s.literal("DescribeImportSnapshotTasks"), "DescribeImportSnapshotTasks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      importTaskIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        importTaskIds: "ImportTaskIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
