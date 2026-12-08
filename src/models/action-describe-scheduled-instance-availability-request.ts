import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  scheduledInstanceRecurrenceRequestSchema,
  type ScheduledInstanceRecurrenceRequest,
} from "./scheduled-instance-recurrence-request.js";
import {
  slotDateTimeRangeRequestSchema,
  type SlotDateTimeRangeRequest,
} from "./slot-date-time-range-request.js";

export type ActionDescribeScheduledInstanceAvailabilityRequest = {
  /** @default "DescribeScheduledInstanceAvailability" */
  action?: "DescribeScheduledInstanceAvailability";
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
  firstSlotStartTimeRange: SlotDateTimeRangeRequest;
  /**
   * The maximum number of results to return in a single call. This value can be between 5 and 300.
   * The default value is 300. To retrieve the remaining results, make another call with the
   * returned NextToken value.
   */
  maxResults?: number;
  /**
   * The maximum available duration, in hours. This value must be greater than
   * MinSlotDurationInHours and less than 1,720.
   */
  maxSlotDurationInHours?: number;
  /**
   * The minimum available duration, in hours. The minimum required duration is 1,200 hours per
   * year. For example, the minimum daily schedule is 4 hours, the minimum weekly schedule is 24
   * hours, and the minimum monthly schedule is 100 hours.
   */
  minSlotDurationInHours?: number;
  /** The token for the next set of results. */
  nextToken?: string;
  recurrence: ScheduledInstanceRecurrenceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeScheduledInstanceAvailabilityRequestSchema: Schema<ActionDescribeScheduledInstanceAvailabilityRequest> =
  s.object<ActionDescribeScheduledInstanceAvailabilityRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeScheduledInstanceAvailability"),
        "DescribeScheduledInstanceAvailability",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      firstSlotStartTimeRange: slotDateTimeRangeRequestSchema,
      maxResults: s.optional(s.int()),
      maxSlotDurationInHours: s.optional(s.int()),
      minSlotDurationInHours: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      recurrence: scheduledInstanceRecurrenceRequestSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        firstSlotStartTimeRange: "FirstSlotStartTimeRange",
        maxResults: "MaxResults",
        maxSlotDurationInHours: "MaxSlotDurationInHours",
        minSlotDurationInHours: "MinSlotDurationInHours",
        nextToken: "NextToken",
        recurrence: "Recurrence",
      },
    },
    { additionalProperties: s.json() },
  );
