import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerConditionSchema,
  type CapacityManagerCondition,
} from "./capacity-manager-condition.js";
import { groupBySchema, type GroupBy } from "./group-by.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";

export type ActionGetCapacityManagerMetricDimensionsRequest = {
  /** @default "GetCapacityManagerMetricDimensions" */
  action?: "GetCapacityManagerMetricDimensions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The dimensions to group by when retrieving available dimension values. This determines which
   * dimension combinations are returned. Required parameter.
   */
  groupBy: GroupBy[];
  /**
   * Conditions to filter which dimension values are returned. Each filter specifies a dimension,
   * comparison operator, and values to match against.
   */
  filterBy?: CapacityManagerCondition[];
  /**
   * The start time for the dimension query, in ISO 8601 format. Only dimensions with data in this
   * time range will be returned.
   */
  startTime: Date;
  /**
   * The end time for the dimension query, in ISO 8601 format. Only dimensions with data in this
   * time range will be returned.
   */
  endTime: Date;
  /**
   * The metric names to use as an additional filter when retrieving dimensions. Only dimensions
   * that have data for these metrics will be returned. Required parameter with maximum size of 1
   * for v1.
   */
  metricNames: MetricName[];
  /**
   * The maximum number of dimension combinations to return. Valid range is 1 to 1000. Use with
   * NextToken for pagination.
   */
  maxResults?: number;
  /**
   * The token for the next page of results. Use this value in a subsequent call to retrieve
   * additional dimension values.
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

export const actionGetCapacityManagerMetricDimensionsRequestSchema: Schema<ActionGetCapacityManagerMetricDimensionsRequest> =
  s.object<ActionGetCapacityManagerMetricDimensionsRequest>(
    {
      action: s.defaulted(
        s.literal("GetCapacityManagerMetricDimensions"),
        "GetCapacityManagerMetricDimensions",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      groupBy: s.array(s.lazy(() => groupBySchema)),
      filterBy: s.optional(s.array(s.lazy(() => capacityManagerConditionSchema))),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      metricNames: s.array(s.lazy(() => metricNameSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupBy: "GroupBy",
        filterBy: "FilterBy",
        startTime: "StartTime",
        endTime: "EndTime",
        metricNames: "MetricNames",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
