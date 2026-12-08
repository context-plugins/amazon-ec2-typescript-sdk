import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationCommitmentInfo = {
  /**
   * The instance capacity that you committed to when you requested the future-dated Capacity
   * Reservation.
   */
  committedInstanceCount?: number;
  /**
   * The date and time at which the commitment duration expires, in the ISO8601 format in the UTC
   * time zone (YYYY-MM-DDThh:mm:ss.sssZ). You can't decrease the instance count or cancel the
   * Capacity Reservation before this date and time.
   */
  commitmentEndDate?: Date;
  /**
   * The commitment duration, in seconds, for the future-dated Capacity Reservation. This is the
   * minimum duration for which you commit to having the Capacity Reservation in the active state in
   * your account after it has been delivered.
   */
  commitmentDuration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationCommitmentInfoSchema: Schema<CapacityReservationCommitmentInfo> =
  s.object<CapacityReservationCommitmentInfo>(
    {
      committedInstanceCount: s.optional(s.int()),
      commitmentEndDate: s.optional(s.dateTime()),
      commitmentDuration: s.optional(s.int()),
      _keysMap: {
        committedInstanceCount: "CommittedInstanceCount",
        commitmentEndDate: "CommitmentEndDate",
        commitmentDuration: "CommitmentDuration",
      },
    },
    { additionalProperties: s.json() },
  );
