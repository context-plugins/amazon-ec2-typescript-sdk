import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventInformationSchema, type EventInformation } from "./event-information.js";
import { eventTypeHistoryRecordSchema, type EventTypeHistoryRecord } from "./event-type-history-record.js";

export type HistoryRecord = {
  eventInformation?: EventInformation;
  /**
   * The event type. error - An error with the Spot Fleet request. fleetRequestChange - A change in
   * the status or configuration of the Spot Fleet request. instanceChange - An instance was
   * launched or terminated. Information - An informational event.
   */
  eventType?: EventTypeHistoryRecord;
  /** The date and time of the event, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyRecordSchema: Schema<HistoryRecord> = s.object<HistoryRecord>(
  {
    eventInformation: s.optional(s.lazy(() => eventInformationSchema)),
    eventType: s.optional(s.lazy(() => eventTypeHistoryRecordSchema)),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      eventInformation: "EventInformation",
      eventType: "EventType",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
