import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  slotStartTimeRangeRequestSchema,
  type SlotStartTimeRangeRequest,
} from "./slot-start-time-range-request.js";

export type ActionDescribeScheduledInstancesRequest = {
  /** @default "DescribeScheduledInstances" */
  action?: "DescribeScheduledInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. availability-zone - The Availability Zone (for example, us-west-2a). instance-type
   * - The instance type (for example, c4.large). platform - The platform (Linux/UNIX or Windows).
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return in a single call. This value can be between 5 and 300.
   * The default value is 100. To retrieve the remaining results, make another call with the
   * returned NextToken value.
   */
  maxResults?: number;
  /** The token for the next set of results. */
  nextToken?: string;
  /** The Scheduled Instance IDs. */
  scheduledInstanceIds?: string[];
  slotStartTimeRange?: SlotStartTimeRangeRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeScheduledInstancesRequestSchema: Schema<ActionDescribeScheduledInstancesRequest> =
  s.object<ActionDescribeScheduledInstancesRequest>(
    {
      action: s.defaulted(s.literal("DescribeScheduledInstances"), "DescribeScheduledInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      scheduledInstanceIds: s.optional(s.array(s.string())),
      slotStartTimeRange: s.optional(s.lazy(() => slotStartTimeRangeRequestSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        scheduledInstanceIds: "ScheduledInstanceIds",
        slotStartTimeRange: "SlotStartTimeRange",
      },
    },
    { additionalProperties: s.json() },
  );
