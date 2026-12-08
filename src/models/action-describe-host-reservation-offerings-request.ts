import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeHostReservationOfferingsRequest = {
  /** @default "DescribeHostReservationOfferings" */
  action?: "DescribeHostReservationOfferings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The filters. instance-family - The instance family of the offering (for example, m4).
   * payment-option - The payment option (NoUpfront | PartialUpfront | AllUpfront).
   */
  filter?: Filter[];
  /**
   * This is the maximum duration of the reservation to purchase, specified in seconds. Reservations
   * are available in one-year and three-year terms. The number of seconds specified must be the
   * number of seconds in a year (365x24x60x60) times one of the supported durations (1 or 3). For
   * example, specify 94608000 for three years.
   */
  maxDuration?: number;
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the returned nextToken value. This value can be
   * between 5 and 500. If maxResults is given a larger value than 500, you receive an error.
   */
  maxResults?: number;
  /**
   * This is the minimum duration of the reservation you'd like to purchase, specified in seconds.
   * Reservations are available in one-year and three-year terms. The number of seconds specified
   * must be the number of seconds in a year (365x24x60x60) times one of the supported durations (1
   * or 3). For example, specify 31536000 for one year.
   */
  minDuration?: number;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** The ID of the reservation offering. */
  offeringId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeHostReservationOfferingsRequestSchema: Schema<ActionDescribeHostReservationOfferingsRequest> =
  s.object<ActionDescribeHostReservationOfferingsRequest>(
    {
      action: s.defaulted(s.literal("DescribeHostReservationOfferings"), "DescribeHostReservationOfferings"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filter: s.optional(s.array(s.lazy(() => filterSchema))),
      maxDuration: s.optional(s.int()),
      maxResults: s.optional(s.int()),
      minDuration: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      offeringId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filter: "Filter",
        maxDuration: "MaxDuration",
        maxResults: "MaxResults",
        minDuration: "MinDuration",
        nextToken: "NextToken",
        offeringId: "OfferingId",
      },
    },
    { additionalProperties: s.json() },
  );
