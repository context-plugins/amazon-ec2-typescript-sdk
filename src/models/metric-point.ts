import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricPoint = {
  /**
   * The start date for the metric point. The starting date for the metric point. The starting time
   * must be formatted as yyyy-mm-ddThh:mm:ss. For example, 2022-06-10T12:00:00.000Z.
   */
  startDate?: Date;
  /**
   * The end date for the metric point. The ending time must be formatted as yyyy-mm-ddThh:mm:ss.
   * For example, 2022-06-12T12:00:00.000Z.
   */
  endDate?: Date;
  value?: number;
  /** The status of the metric point. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricPointSchema: Schema<MetricPoint> = s.object<MetricPoint>(
  {
    startDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    value: s.optional(s.float64()),
    status: s.optional(s.string()),
    _keysMap: {
      startDate: "StartDate",
      endDate: "EndDate",
      value: "Value",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
