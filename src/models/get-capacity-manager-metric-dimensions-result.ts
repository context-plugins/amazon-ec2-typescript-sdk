import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerDimensionSchema,
  type CapacityManagerDimension,
} from "./capacity-manager-dimension.js";

export type GetCapacityManagerMetricDimensionsResult = {
  /**
   * The available dimension combinations that have data within the specified time range and
   * filters.
   */
  metricDimensionResults?: CapacityManagerDimension[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityManagerMetricDimensionsResultSchema: Schema<GetCapacityManagerMetricDimensionsResult> =
  s.object<GetCapacityManagerMetricDimensionsResult>(
    {
      metricDimensionResults: s.optional(s.array(s.lazy(() => capacityManagerDimensionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        metricDimensionResults: "MetricDimensionResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
