import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerConditionSchema,
  type CapacityManagerCondition,
} from "./capacity-manager-condition.js";
import { groupBySchema, type GroupBy } from "./group-by.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";

export type ActionGetCapacityManagerMetricDataRequest = {
  /** @default "GetCapacityManagerMetricData" */
  action?: "GetCapacityManagerMetricData";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The names of the metrics to retrieve. Maximum of 10 metrics per request. */
  metricNames: MetricName[];
  /**
   * The start time for the metric data query, in ISO 8601 format. The time range (end time - start
   * time) must be a multiple of the specified period.
   */
  startTime: Date;
  /**
   * The end time for the metric data query, in ISO 8601 format. If the end time is beyond the
   * latest ingested data, it will be automatically adjusted to the latest available data point.
   */
  endTime: Date;
  /** The granularity, in seconds, of the returned data points. */
  period: number;
  /**
   * The dimensions by which to group the metric data. This determines how the data is aggregated
   * and returned.
   */
  groupBy?: GroupBy[];
  /**
   * Conditions to filter the metric data. Each filter specifies a dimension, comparison operator
   * ('equals', 'in'), and values to match against.
   */
  filterBy?: CapacityManagerCondition[];
  /**
   * The maximum number of data points to return. Valid range is 1 to 100,000. Use with NextToken
   * for pagination of large result sets.
   */
  maxResults?: number;
  /**
   * The token for the next page of results. Use this value in a subsequent call to retrieve
   * additional data points.
   */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetCapacityManagerMetricDataRequestSchema: Schema<ActionGetCapacityManagerMetricDataRequest> =
  s.object<ActionGetCapacityManagerMetricDataRequest>(
    {
      action: s.defaulted(s.literal("GetCapacityManagerMetricData"), "GetCapacityManagerMetricData"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      metricNames: s.array(s.lazy(() => metricNameSchema)),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      period: s.int(),
      groupBy: s.optional(s.array(s.lazy(() => groupBySchema))),
      filterBy: s.optional(s.array(s.lazy(() => capacityManagerConditionSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        metricNames: "MetricNames",
        startTime: "StartTime",
        endTime: "EndTime",
        period: "Period",
        groupBy: "GroupBy",
        filterBy: "FilterBy",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
