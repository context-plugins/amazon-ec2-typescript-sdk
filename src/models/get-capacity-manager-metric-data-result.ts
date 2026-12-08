import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDataResultSchema, type MetricDataResult } from "./metric-data-result.js";

export type GetCapacityManagerMetricDataResult = {
  /**
   * The metric data points returned by the query. Each result contains dimension values, timestamp,
   * and metric values with their associated statistics.
   */
  metricDataResults?: MetricDataResult[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityManagerMetricDataResultSchema: Schema<GetCapacityManagerMetricDataResult> =
  s.object<GetCapacityManagerMetricDataResult>(
    {
      metricDataResults: s.optional(s.array(s.lazy(() => metricDataResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        metricDataResults: "MetricDataResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
