import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlotDateTimeRangeRequest = {
  /** The earliest date and time, in UTC, for the Scheduled Instance to start. */
  earliestTime: Date;
  /**
   * The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later
   * than or equal to the earliest date and at most three months in the future.
   */
  latestTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slotDateTimeRangeRequestSchema: Schema<SlotDateTimeRangeRequest> =
  s.object<SlotDateTimeRangeRequest>(
    {
      earliestTime: s.dateTime(),
      latestTime: s.dateTime(),
      _keysMap: {
        earliestTime: "EarliestTime",
        latestTime: "LatestTime",
      },
    },
    { additionalProperties: s.json() },
  );
