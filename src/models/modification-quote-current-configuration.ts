import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModificationQuoteCurrentConfiguration = {
  /** The number of instances in the Capacity Reservation. */
  instanceCount?: number;
  /** The current state of the Capacity Reservation. */
  reservationState?: string;
  /** The start date that the Capacity Reservation has before the quoted modification is applied. */
  startDate?: Date;
  /**
   * The start date that the Capacity Reservation was originally requested with. This value does not
   * change when you push out the start date.
   */
  originalStartDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modificationQuoteCurrentConfigurationSchema: Schema<ModificationQuoteCurrentConfiguration> =
  s.object<ModificationQuoteCurrentConfiguration>(
    {
      instanceCount: s.optional(s.int()),
      reservationState: s.optional(s.string()),
      startDate: s.optional(s.dateTime()),
      originalStartDate: s.optional(s.dateTime()),
      _keysMap: {
        instanceCount: "InstanceCount",
        reservationState: "ReservationState",
        startDate: "StartDate",
        originalStartDate: "OriginalStartDate",
      },
    },
    { additionalProperties: s.json() },
  );
