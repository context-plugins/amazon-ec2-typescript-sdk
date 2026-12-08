import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeStatusAction = {
  /** The code identifying the operation, for example, enable-volume-io. */
  code?: string;
  /** A description of the operation. */
  description?: string;
  /** The ID of the event associated with this operation. */
  eventId?: string;
  /** The event type associated with this operation. */
  eventType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeStatusActionSchema: Schema<VolumeStatusAction> = s.object<VolumeStatusAction>(
  {
    code: s.optional(s.string()),
    description: s.optional(s.string()),
    eventId: s.optional(s.string()),
    eventType: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      description: "Description",
      eventId: "EventId",
      eventType: "EventType",
    },
  },
  { additionalProperties: s.json() },
);
