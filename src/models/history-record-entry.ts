import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventInformationSchema, type EventInformation } from "./event-information.js";
import {
  eventTypeHistoryRecordEntrySchema,
  type EventTypeHistoryRecordEntry,
} from "./event-type-history-record-entry.js";

export type HistoryRecordEntry = {
  eventInformation?: EventInformation;
  /** The event type. */
  eventType?: EventTypeHistoryRecordEntry;
  /** The date and time of the event, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ). */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyRecordEntrySchema: Schema<HistoryRecordEntry> = s.object<HistoryRecordEntry>(
  {
    eventInformation: s.optional(s.lazy(() => eventInformationSchema)),
    eventType: s.optional(s.lazy(() => eventTypeHistoryRecordEntrySchema)),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      eventInformation: "EventInformation",
      eventType: "EventType",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
