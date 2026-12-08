import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeApplicationStatusRequest = {
  /** @default "DescribeApplicationStatus" */
  action?: "DescribeApplicationStatus";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the instances for which to describe application status. */
  instanceIds?: string[];
  /**
   * The filters. availability-zone-id – The ID of the Availability Zone. status – The
   * instance-level application status. For valid values and their meanings, see ApplicationStatus.
   */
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
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeApplicationStatusRequestSchema: Schema<ActionDescribeApplicationStatusRequest> =
  s.object<ActionDescribeApplicationStatusRequest>(
    {
      action: s.defaulted(s.literal("DescribeApplicationStatus"), "DescribeApplicationStatus"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
