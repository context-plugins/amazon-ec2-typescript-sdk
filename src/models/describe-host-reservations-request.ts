import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeHostReservationsRequest = {
  /**
   * The filters. instance-family - The instance family (for example, m4). payment-option - The
   * payment option (NoUpfront | PartialUpfront | AllUpfront). state - The state of the reservation
   * (payment-pending | payment-failed | active | retired). tag: - The key/value combination of a
   * tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   * filter value. For example, to find all resources that have a tag with the key Owner and the
   * value TeamA, specify tag:Owner for the filter name and TeamA for the filter value. tag-key -
   * The key of a tag assigned to the resource. Use
   */
  filter?: Filter[];
  /** The host reservation IDs. */
  hostReservationIdSet?: string[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the returned nextToken value. This value can be
   * between 5 and 500. If maxResults is given a larger value than 500, you receive an error.
   */
  maxResults?: number;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHostReservationsRequestSchema: Schema<DescribeHostReservationsRequest> =
  s.object<DescribeHostReservationsRequest>(
    {
      filter: s.optional(s.array(s.lazy(() => filterSchema))),
      hostReservationIdSet: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filter: "Filter",
        hostReservationIdSet: "HostReservationIdSet",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
