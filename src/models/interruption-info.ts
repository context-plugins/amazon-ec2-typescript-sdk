import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interruptionTypeInterruptionInfoSchema,
  type InterruptionTypeInterruptionInfo,
} from "./interruption-type-interruption-info.js";

export type InterruptionInfo = {
  /**
   * The ID of the source Capacity Reservation from which the interruptible reservation was created.
   */
  sourceCapacityReservationId?: string;
  /**
   * The interruption type that determines how instances are terminated when capacity is reclaimed.
   */
  interruptionType?: InterruptionTypeInterruptionInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interruptionInfoSchema: Schema<InterruptionInfo> = s.object<InterruptionInfo>(
  {
    sourceCapacityReservationId: s.optional(s.string()),
    interruptionType: s.optional(s.lazy(() => interruptionTypeInterruptionInfoSchema)),
    _keysMap: {
      sourceCapacityReservationId: "SourceCapacityReservationId",
      interruptionType: "InterruptionType",
    },
  },
  { additionalProperties: s.json() },
);
