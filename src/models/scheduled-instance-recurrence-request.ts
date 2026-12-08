import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledInstanceRecurrenceRequest = {
  /** The frequency (Daily, Weekly, or Monthly). */
  frequency?: string;
  /**
   * The interval quantity. The interval unit depends on the value of Frequency. For example, every
   * 2 weeks or every 2 months.
   */
  interval?: number;
  /**
   * The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly
   * schedule, this is one or more days of the week (1-7, where 1 is Sunday). You can't specify this
   * value with a daily schedule. If the occurrence is relative to the end of the month, you can
   * specify only a single day.
   */
  occurrenceDays?: number[];
  /**
   * Indicates whether the occurrence is relative to the end of the specified week or month. You
   * can't specify this value with a daily schedule.
   */
  occurrenceRelativeToEnd?: boolean;
  /**
   * The unit for OccurrenceDays (DayOfWeek or DayOfMonth). This value is required for a monthly
   * schedule. You can't specify DayOfWeek with a weekly schedule. You can't specify this value with
   * a daily schedule.
   */
  occurrenceUnit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstanceRecurrenceRequestSchema: Schema<ScheduledInstanceRecurrenceRequest> =
  s.object<ScheduledInstanceRecurrenceRequest>(
    {
      frequency: s.optional(s.string()),
      interval: s.optional(s.int()),
      occurrenceDays: s.optional(s.array(s.int())),
      occurrenceRelativeToEnd: s.optional(s.boolean()),
      occurrenceUnit: s.optional(s.string()),
      _keysMap: {
        frequency: "Frequency",
        interval: "Interval",
        occurrenceDays: "OccurrenceDays",
        occurrenceRelativeToEnd: "OccurrenceRelativeToEnd",
        occurrenceUnit: "OccurrenceUnit",
      },
    },
    { additionalProperties: s.json() },
  );
