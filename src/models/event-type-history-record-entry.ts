import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event type. */
export const EventTypeHistoryRecordEntry = {
  InstanceChange: "instance-change",
  FleetChange: "fleet-change",
  ServiceError: "service-error",
} as const;
export type EventTypeHistoryRecordEntry =
  | (typeof EventTypeHistoryRecordEntry)[keyof typeof EventTypeHistoryRecordEntry]
  | (string & {});

export const eventTypeHistoryRecordEntrySchema: EnumSchema<EventTypeHistoryRecordEntry> =
  s.enumOf<EventTypeHistoryRecordEntry>(EventTypeHistoryRecordEntry);
