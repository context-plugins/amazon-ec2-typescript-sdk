import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endWeekDaySchema, type EndWeekDay } from "./end-week-day.js";
import { startWeekDaySchema, type StartWeekDay } from "./start-week-day.js";

export type InstanceEventWindowTimeRangeRequest = {
  /** The day on which the time range begins. */
  startWeekDay?: StartWeekDay;
  /** The hour when the time range begins. */
  startHour?: number;
  /** The day on which the time range ends. */
  endWeekDay?: EndWeekDay;
  /** The hour when the time range ends. */
  endHour?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEventWindowTimeRangeRequestSchema: Schema<InstanceEventWindowTimeRangeRequest> =
  s.object<InstanceEventWindowTimeRangeRequest>(
    {
      startWeekDay: s.optional(s.lazy(() => startWeekDaySchema)),
      startHour: s.optional(s.int()),
      endWeekDay: s.optional(s.lazy(() => endWeekDaySchema)),
      endHour: s.optional(s.int()),
      _keysMap: {
        startWeekDay: "StartWeekDay",
        startHour: "StartHour",
        endWeekDay: "EndWeekDay",
        endHour: "EndHour",
      },
    },
    { additionalProperties: s.json() },
  );
