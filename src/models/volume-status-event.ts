import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeStatusEvent = {
  /** A description of the event. */
  description?: string;
  /** The ID of this event. */
  eventId?: string;
  /** The type of this event. */
  eventType?: string;
  /** The latest end time of the event. */
  notAfter?: Date;
  /** The earliest start time of the event. */
  notBefore?: Date;
  /** The ID of the instance associated with the event. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeStatusEventSchema: Schema<VolumeStatusEvent> = s.object<VolumeStatusEvent>(
  {
    description: s.optional(s.string()),
    eventId: s.optional(s.string()),
    eventType: s.optional(s.string()),
    notAfter: s.optional(s.dateTime()),
    notBefore: s.optional(s.dateTime()),
    instanceId: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      eventId: "EventId",
      eventType: "EventType",
      notAfter: "NotAfter",
      notBefore: "NotBefore",
      instanceId: "InstanceId",
    },
  },
  { additionalProperties: s.json() },
);
