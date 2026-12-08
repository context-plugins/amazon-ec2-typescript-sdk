import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerDimensionSchema,
  type CapacityManagerDimension,
} from "./capacity-manager-dimension.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";

export type MetricDataResult = {
  dimension?: CapacityManagerDimension;
  /** The timestamp for this data point, indicating when the capacity usage occurred. */
  timestamp?: Date;
  /**
   * The metric values and statistics for this data point, containing the actual capacity usage
   * numbers.
   */
  metricValues?: MetricValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDataResultSchema: Schema<MetricDataResult> = s.object<MetricDataResult>(
  {
    dimension: s.optional(s.lazy(() => capacityManagerDimensionSchema)),
    timestamp: s.optional(s.dateTime()),
    metricValues: s.optional(s.array(s.lazy(() => metricValueSchema))),
    _keysMap: {
      dimension: "Dimension",
      timestamp: "Timestamp",
      metricValues: "MetricValues",
    },
  },
  { additionalProperties: s.json() },
);
