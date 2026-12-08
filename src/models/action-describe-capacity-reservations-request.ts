import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCapacityReservationsRequest = {
  /** @default "DescribeCapacityReservations" */
  action?: "DescribeCapacityReservations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation. */
  capacityReservationIds?: string[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * One or more filters. instance-type - The type of instance for which the Capacity Reservation
   * reserves capacity. owner-id - The ID of the Amazon Web Services account that owns the Capacity
   * Reservation. instance-platform - The type of operating system for which the Capacity
   * Reservation reserves capacity. availability-zone - The Availability Zone of the Capacity
   * Reservation. tenancy - Indicates the tenancy of the Capacity Reservation. A Capacity
   * Reservation can have one of the following tenancy settings: default - The Capacity Reservation
   * is created on hardware that is shared with other Amazon We
   */
  filters?: Filter[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeCapacityReservationsRequestSchema: Schema<ActionDescribeCapacityReservationsRequest> =
  s.object<ActionDescribeCapacityReservationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeCapacityReservations"), "DescribeCapacityReservations"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationIds: "CapacityReservationIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
