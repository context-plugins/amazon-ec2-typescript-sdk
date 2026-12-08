import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeCapacityManagerDataExportsRequest = {
  /**
   * The IDs of the data export configurations to describe. If not specified, all export
   * configurations are returned.
   */
  capacityManagerDataExportIds?: string[];
  /**
   * The maximum number of results to return in a single call. If not specified, up to 1000 results
   * are returned.
   */
  maxResults?: number;
  /**
   * The token for the next page of results. Use this value in a subsequent call to retrieve
   * additional results.
   */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters to narrow the results. Supported filters include export status, creation
   * date, and S3 bucket name.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityManagerDataExportsRequestSchema: Schema<DescribeCapacityManagerDataExportsRequest> =
  s.object<DescribeCapacityManagerDataExportsRequest>(
    {
      capacityManagerDataExportIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        capacityManagerDataExportIds: "CapacityManagerDataExportIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
