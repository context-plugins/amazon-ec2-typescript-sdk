import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCapacityReservationFleetsRequest = {
  /** @default "DescribeCapacityReservationFleets" */
  action?: "DescribeCapacityReservationFleets";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Capacity Reservation Fleets to describe. */
  capacityReservationFleetIds?: string[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * One or more filters. state - The state of the Fleet (submitted | modifying | active |
   * partially_fulfilled | expiring | expired | cancelling | cancelled | failed).
   * instance-match-criteria - The instance matching criteria for the Fleet. Only open is supported.
   * tenancy - The tenancy of the Fleet (default | dedicated). allocation-strategy - The allocation
   * strategy used by the Fleet. Only prioritized is supported.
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

export const actionDescribeCapacityReservationFleetsRequestSchema: Schema<ActionDescribeCapacityReservationFleetsRequest> =
  s.object<ActionDescribeCapacityReservationFleetsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeCapacityReservationFleets"),
        "DescribeCapacityReservationFleets",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationFleetIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationFleetIds: "CapacityReservationFleetIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
