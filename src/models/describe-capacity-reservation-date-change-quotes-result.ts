import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationModificationQuoteSchema,
  type CapacityReservationModificationQuote,
} from "./capacity-reservation-modification-quote.js";

export type DescribeCapacityReservationDateChangeQuotesResult = {
  /** Information about the Capacity Reservation date change quotes. */
  capacityReservationModificationQuotes?: CapacityReservationModificationQuote[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationDateChangeQuotesResultSchema: Schema<DescribeCapacityReservationDateChangeQuotesResult> =
  s.object<DescribeCapacityReservationDateChangeQuotesResult>(
    {
      capacityReservationModificationQuotes: s.optional(
        s.array(s.lazy(() => capacityReservationModificationQuoteSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityReservationModificationQuotes: "CapacityReservationModificationQuotes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
