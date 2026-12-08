import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationAdjustmentDetails = {
  /** The start date that the Capacity Reservation will have after the adjustment. */
  startDate?: Date;
  /** The end date that the Capacity Reservation will have after the adjustment. */
  endDate?: Date;
  /** The date and time at which the commitment duration will expire after the adjustment. */
  commitmentEndDate?: Date;
  /**
   * Indicates the way in which the Capacity Reservation will end after the adjustment. Possible
   * values are: unlimited - The Capacity Reservation remains active until you explicitly cancel it.
   * limited - The Capacity Reservation expires automatically at the date and time given by endDate.
   */
  endDateType?: string;
  /**
   * The commitment duration, in seconds, that the Capacity Reservation will have after the
   * adjustment.
   */
  commitmentDuration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationAdjustmentDetailsSchema: Schema<CapacityReservationAdjustmentDetails> =
  s.object<CapacityReservationAdjustmentDetails>(
    {
      startDate: s.optional(s.dateTime()),
      endDate: s.optional(s.dateTime()),
      commitmentEndDate: s.optional(s.dateTime()),
      endDateType: s.optional(s.string()),
      commitmentDuration: s.optional(s.int()),
      _keysMap: {
        startDate: "StartDate",
        endDate: "EndDate",
        commitmentEndDate: "CommitmentEndDate",
        endDateType: "EndDateType",
        commitmentDuration: "CommitmentDuration",
      },
    },
    { additionalProperties: s.json() },
  );
