import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import { instanceSchema, type Instance } from "./instance.js";

export type Reservation = {
  /** The ID of the reservation. */
  reservationId?: string;
  /** The ID of the Amazon Web Services account that owns the reservation. */
  ownerId?: string;
  /**
   * The ID of the requester that launched the instances on your behalf (for example, Amazon Web
   * Services Management Console or Auto Scaling).
   */
  requesterId?: string;
  /** Not supported. */
  groups?: GroupIdentifier[];
  /** The instances. */
  instances?: Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationSchema: Schema<Reservation> = s.object<Reservation>(
  {
    reservationId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    requesterId: s.optional(s.string()),
    groups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
    instances: s.optional(s.array(s.lazy(() => instanceSchema))),
    _keysMap: {
      reservationId: "ReservationId",
      ownerId: "OwnerId",
      requesterId: "RequesterId",
      groups: "Groups",
      instances: "Instances",
    },
  },
  { additionalProperties: s.json() },
);
