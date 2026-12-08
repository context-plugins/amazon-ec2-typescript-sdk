import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlotStartTimeRangeRequest = {
  /** The earliest date and time, in UTC, for the Scheduled Instance to start. */
  earliestTime?: Date;
  /** The latest date and time, in UTC, for the Scheduled Instance to start. */
  latestTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slotStartTimeRangeRequestSchema: Schema<SlotStartTimeRangeRequest> =
  s.object<SlotStartTimeRangeRequest>(
    {
      earliestTime: s.optional(s.dateTime()),
      latestTime: s.optional(s.dateTime()),
      _keysMap: {
        earliestTime: "EarliestTime",
        latestTime: "LatestTime",
      },
    },
    { additionalProperties: s.json() },
  );
