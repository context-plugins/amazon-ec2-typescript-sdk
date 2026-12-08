import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledInstanceRecurrence = {
  /** The frequency (Daily, Weekly, or Monthly). */
  frequency?: string;
  /**
   * The interval quantity. The interval unit depends on the value of frequency. For example, every
   * 2 weeks or every 2 months.
   */
  interval?: number;
  /**
   * The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly
   * schedule, this is one or more days of the week (1-7, where 1 is Sunday).
   */
  occurrenceDaySet?: number[];
  /** Indicates whether the occurrence is relative to the end of the specified week or month. */
  occurrenceRelativeToEnd?: boolean;
  /** The unit for occurrenceDaySet (DayOfWeek or DayOfMonth). */
  occurrenceUnit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstanceRecurrenceSchema: Schema<ScheduledInstanceRecurrence> =
  s.object<ScheduledInstanceRecurrence>(
    {
      frequency: s.optional(s.string()),
      interval: s.optional(s.int()),
      occurrenceDaySet: s.optional(s.array(s.int())),
      occurrenceRelativeToEnd: s.optional(s.boolean()),
      occurrenceUnit: s.optional(s.string()),
      _keysMap: {
        frequency: "Frequency",
        interval: "Interval",
        occurrenceDaySet: "OccurrenceDaySet",
        occurrenceRelativeToEnd: "OccurrenceRelativeToEnd",
        occurrenceUnit: "OccurrenceUnit",
      },
    },
    { additionalProperties: s.json() },
  );
