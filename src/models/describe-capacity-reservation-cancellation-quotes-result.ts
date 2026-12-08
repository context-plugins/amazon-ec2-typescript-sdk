import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationCancellationQuoteSchema,
  type CapacityReservationCancellationQuote,
} from "./capacity-reservation-cancellation-quote.js";

export type DescribeCapacityReservationCancellationQuotesResult = {
  /** Information about the Capacity Reservation cancellation quotes. */
  capacityReservationCancellationQuotes?: CapacityReservationCancellationQuote[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationCancellationQuotesResultSchema: Schema<DescribeCapacityReservationCancellationQuotesResult> =
  s.object<DescribeCapacityReservationCancellationQuotesResult>(
    {
      capacityReservationCancellationQuotes: s.optional(
        s.array(s.lazy(() => capacityReservationCancellationQuoteSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityReservationCancellationQuotes: "CapacityReservationCancellationQuotes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
