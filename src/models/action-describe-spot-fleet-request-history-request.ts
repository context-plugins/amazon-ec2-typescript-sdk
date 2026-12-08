import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventTypeFleetRequestChangeSchema,
  type EventTypeFleetRequestChange,
} from "./event-type-fleet-request-change.js";

export type ActionDescribeSpotFleetRequestHistoryRequest = {
  /** @default "DescribeSpotFleetRequestHistory" */
  action?: "DescribeSpotFleetRequestHistory";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId: string;
  /** The type of events to describe. By default, all events are described. */
  eventType?: EventTypeFleetRequestChange;
  /**
   * The starting date and time for the events, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ).
   */
  startTime: Date;
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSpotFleetRequestHistoryRequestSchema: Schema<ActionDescribeSpotFleetRequestHistoryRequest> =
  s.object<ActionDescribeSpotFleetRequestHistoryRequest>(
    {
      action: s.defaulted(s.literal("DescribeSpotFleetRequestHistory"), "DescribeSpotFleetRequestHistory"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      spotFleetRequestId: s.string(),
      eventType: s.optional(s.lazy(() => eventTypeFleetRequestChangeSchema)),
      startTime: s.dateTime(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        spotFleetRequestId: "SpotFleetRequestId",
        eventType: "EventType",
        startTime: "StartTime",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
