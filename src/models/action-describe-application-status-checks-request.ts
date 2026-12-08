import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeApplicationStatusChecksRequest = {
  /** @default "DescribeApplicationStatusChecks" */
  action?: "DescribeApplicationStatusChecks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the application status checks to describe. */
  applicationStatusCheckIds?: string[];
  /** The filters. aggregation – The aggregation setting. Valid values: included and excluded. */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * Specifies whether to include recently deleted application status checks that remain available
   * during the deletion grace period. If you omit this parameter or set it to false, the response
   * includes only active checks.
   */
  includeAll?: boolean;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeApplicationStatusChecksRequestSchema: Schema<ActionDescribeApplicationStatusChecksRequest> =
  s.object<ActionDescribeApplicationStatusChecksRequest>(
    {
      action: s.defaulted(s.literal("DescribeApplicationStatusChecks"), "DescribeApplicationStatusChecks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      applicationStatusCheckIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      includeAll: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        applicationStatusCheckIds: "ApplicationStatusCheckIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        includeAll: "IncludeAll",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
