import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The event type. error - An error with the Spot Fleet request. fleetRequestChange - A change in
 * the status or configuration of the Spot Fleet request. instanceChange - An instance was launched
 * or terminated. Information - An informational event.
 */
export const EventTypeHistoryRecord = {
  InstanceChange: "instanceChange",
  FleetRequestChange: "fleetRequestChange",
  Error: "error",
  Information: "information",
} as const;
export type EventTypeHistoryRecord =
  | (typeof EventTypeHistoryRecord)[keyof typeof EventTypeHistoryRecord]
  | (string & {});

export const eventTypeHistoryRecordSchema: EnumSchema<EventTypeHistoryRecord> =
  s.enumOf<EventTypeHistoryRecord>(EventTypeHistoryRecord);
