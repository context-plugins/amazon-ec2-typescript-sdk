import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModificationReservationUpdate = {
  /**
   * The date and time at which the commitment duration will expire after the modification, in the
   * ISO8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ).
   */
  newCommitmentEndDate?: Date;
  /**
   * The start date that the Capacity Reservation will have after the modification, in the ISO8601
   * format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ).
   */
  newStartDate?: Date;
  /**
   * The commitment duration, in seconds, that the Capacity Reservation will have after the
   * modification.
   */
  newCommitmentDuration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modificationReservationUpdateSchema: Schema<ModificationReservationUpdate> =
  s.object<ModificationReservationUpdate>(
    {
      newCommitmentEndDate: s.optional(s.dateTime()),
      newStartDate: s.optional(s.dateTime()),
      newCommitmentDuration: s.optional(s.int()),
      _keysMap: {
        newCommitmentEndDate: "NewCommitmentEndDate",
        newStartDate: "NewStartDate",
        newCommitmentDuration: "NewCommitmentDuration",
      },
    },
    { additionalProperties: s.json() },
  );
