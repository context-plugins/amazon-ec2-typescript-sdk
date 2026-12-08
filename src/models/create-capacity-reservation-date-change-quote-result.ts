import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationModificationQuoteSchema,
  type CapacityReservationModificationQuote,
} from "./capacity-reservation-modification-quote.js";

export type CreateCapacityReservationDateChangeQuoteResult = {
  capacityReservationModificationQuote?: CapacityReservationModificationQuote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityReservationDateChangeQuoteResultSchema: Schema<CreateCapacityReservationDateChangeQuoteResult> =
  s.object<CreateCapacityReservationDateChangeQuoteResult>(
    {
      capacityReservationModificationQuote: s.optional(
        s.lazy(() => capacityReservationModificationQuoteSchema),
      ),
      _keysMap: {
        capacityReservationModificationQuote: "CapacityReservationModificationQuote",
      },
    },
    { additionalProperties: s.json() },
  );
