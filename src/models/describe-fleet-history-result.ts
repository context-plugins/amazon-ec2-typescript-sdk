import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historyRecordEntrySchema, type HistoryRecordEntry } from "./history-record-entry.js";

export type DescribeFleetHistoryResult = {
  /** Information about the events in the history of the EC2 Fleet. */
  historyRecords?: HistoryRecordEntry[];
  /**
   * The last date and time for the events, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). All
   * records up to this time were retrieved. If nextToken indicates that there are more items, this
   * value is not present.
   */
  lastEvaluatedTime?: Date;
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The ID of the EC Fleet. */
  fleetId?: string;
  /** The start date and time for the events, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). */
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetHistoryResultSchema: Schema<DescribeFleetHistoryResult> =
  s.object<DescribeFleetHistoryResult>(
    {
      historyRecords: s.optional(s.array(s.lazy(() => historyRecordEntrySchema))),
      lastEvaluatedTime: s.optional(s.dateTime()),
      nextToken: s.optional(s.string()),
      fleetId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      _keysMap: {
        historyRecords: "HistoryRecords",
        lastEvaluatedTime: "LastEvaluatedTime",
        nextToken: "NextToken",
        fleetId: "FleetId",
        startTime: "StartTime",
      },
    },
    { additionalProperties: s.json() },
  );
