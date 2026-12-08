import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of events to describe. By default, all events are described. */
export const EventTypeFleetRequestChange = {
  InstanceChange: "instanceChange",
  FleetRequestChange: "fleetRequestChange",
  Error: "error",
  Information: "information",
} as const;
export type EventTypeFleetRequestChange =
  | (typeof EventTypeFleetRequestChange)[keyof typeof EventTypeFleetRequestChange]
  | (string & {});

export const eventTypeFleetRequestChangeSchema: EnumSchema<EventTypeFleetRequestChange> =
  s.enumOf<EventTypeFleetRequestChange>(EventTypeFleetRequestChange);
