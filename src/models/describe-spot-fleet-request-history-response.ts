import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historyRecordSchema, type HistoryRecord } from "./history-record.js";

export type DescribeSpotFleetRequestHistoryResponse = {
  /** Information about the events in the history of the Spot Fleet request. */
  historyRecords?: HistoryRecord[];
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
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId?: string;
  /**
   * The starting date and time for the events, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ).
   */
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpotFleetRequestHistoryResponseSchema: Schema<DescribeSpotFleetRequestHistoryResponse> =
  s.object<DescribeSpotFleetRequestHistoryResponse>(
    {
      historyRecords: s.optional(s.array(s.lazy(() => historyRecordSchema))),
      lastEvaluatedTime: s.optional(s.dateTime()),
      nextToken: s.optional(s.string()),
      spotFleetRequestId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      _keysMap: {
        historyRecords: "HistoryRecords",
        lastEvaluatedTime: "LastEvaluatedTime",
        nextToken: "NextToken",
        spotFleetRequestId: "SpotFleetRequestId",
        startTime: "StartTime",
      },
    },
    { additionalProperties: s.json() },
  );
