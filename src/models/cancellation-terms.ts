import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancellationTypeSchema, type CancellationType } from "./cancellation-type.js";

export type CancellationTerms = {
  /** The type of cancellation charge. Possible values include commitment-wind-down. */
  cancellationType?: CancellationType;
  /** The state that the Capacity Reservation will transition to after cancellation. */
  reservationState?: string;
  /** The number of instances under commitment after cancellation. */
  committedInstanceCount?: number;
  /** The number of hours for which cancellation charges will apply. */
  chargeCommitmentDurationHours?: number;
  /** The date and time at which cancellation charges will stop. */
  chargeEndDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancellationTermsSchema: Schema<CancellationTerms> = s.object<CancellationTerms>(
  {
    cancellationType: s.optional(s.lazy(() => cancellationTypeSchema)),
    reservationState: s.optional(s.string()),
    committedInstanceCount: s.optional(s.int()),
    chargeCommitmentDurationHours: s.optional(s.int()),
    chargeEndDate: s.optional(s.dateTime()),
    _keysMap: {
      cancellationType: "CancellationType",
      reservationState: "ReservationState",
      committedInstanceCount: "CommittedInstanceCount",
      chargeCommitmentDurationHours: "ChargeCommitmentDurationHours",
      chargeEndDate: "ChargeEndDate",
    },
  },
  { additionalProperties: s.json() },
);
