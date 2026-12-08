import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of events to describe. By default, all events are described. */
export const EventType = {
  InstanceChange: "instance-change",
  FleetChange: "fleet-change",
  ServiceError: "service-error",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType] | (string & {});

export const eventTypeSchema: EnumSchema<EventType> = s.enumOf<EventType>(EventType);
