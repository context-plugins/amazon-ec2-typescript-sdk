import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCapacityReservationCancellationQuotesRequest = {
  /** @default "DescribeCapacityReservationCancellationQuotes" */
  action?: "DescribeCapacityReservationCancellationQuotes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the cancellation quotes to describe. */
  capacityReservationCancellationQuoteIds?: string[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** One or more filters. Filter names and values are case-sensitive. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeCapacityReservationCancellationQuotesRequestSchema: Schema<ActionDescribeCapacityReservationCancellationQuotesRequest> =
  s.object<ActionDescribeCapacityReservationCancellationQuotesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeCapacityReservationCancellationQuotes"),
        "DescribeCapacityReservationCancellationQuotes",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationCancellationQuoteIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationCancellationQuoteIds: "CapacityReservationCancellationQuoteIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
