import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationCancellationQuoteSchema,
  type CapacityReservationCancellationQuote,
} from "./capacity-reservation-cancellation-quote.js";

export type CreateCapacityReservationCancellationQuoteResult = {
  capacityReservationCancellationQuote?: CapacityReservationCancellationQuote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityReservationCancellationQuoteResultSchema: Schema<CreateCapacityReservationCancellationQuoteResult> =
  s.object<CreateCapacityReservationCancellationQuoteResult>(
    {
      capacityReservationCancellationQuote: s.optional(
        s.lazy(() => capacityReservationCancellationQuoteSchema),
      ),
      _keysMap: {
        capacityReservationCancellationQuote: "CapacityReservationCancellationQuote",
      },
    },
    { additionalProperties: s.json() },
  );
