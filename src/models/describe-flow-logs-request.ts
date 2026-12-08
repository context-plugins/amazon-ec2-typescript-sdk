import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeFlowLogsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters. deliver-log-status - The status of the logs delivery (SUCCESS | FAILED).
   * log-destination-type - The type of destination for the flow log data (cloud-watch-logs | s3 |
   * kinesis-data-firehose). flow-log-id - The ID of the flow log. log-group-name - The name of the
   * log group. resource-id - The ID of the VPC, subnet, or network interface. traffic-type - The
   * type of traffic (ACCEPT | REJECT | ALL). tag: - The key/value combination of a tag assigned to
   * the resource. Use the tag key in the filter name and the tag value as the filter value. For
   * example, to find all resources that h
   */
  filter?: Filter[];
  /** One or more flow log IDs. Constraint: Maximum of 1000 flow log IDs. */
  flowLogIds?: string[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token to request the next page of items. Pagination continues from the end of the items
   * returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowLogsRequestSchema: Schema<DescribeFlowLogsRequest> =
  s.object<DescribeFlowLogsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      filter: s.optional(s.array(s.lazy(() => filterSchema))),
      flowLogIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        filter: "Filter",
        flowLogIds: "FlowLogIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
