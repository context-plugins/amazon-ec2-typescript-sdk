import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { roleSchema, type Role } from "./role.js";

export type ActionDescribeCapacityReservationBillingRequestsRequest = {
  /** @default "DescribeCapacityReservationBillingRequests" */
  action?: "DescribeCapacityReservationBillingRequests";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation. */
  capacityReservationIds?: string[];
  /**
   * Specify one of the following: odcr-owner - If you are the Capacity Reservation owner, specify
   * this value to view requests that you have initiated. Not supported with the requested-by
   * filter. unused-reservation-billing-owner - If you are the consumer account, specify this value
   * to view requests that have been sent to you. Not supported with the
   * unused-reservation-billing-owner filter.
   */
  role: Role;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * One or more filters. status - The state of the request (pending | accepted | rejected |
   * cancelled | revoked | expired). requested-by - The account ID of the Capacity Reservation owner
   * that initiated the request. Not supported if you specify requested-by for Role.
   * unused-reservation-billing-owner - The ID of the consumer account to which the request was
   * sent. Not supported if you specify unused-reservation-billing-owner for Role.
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

export const actionDescribeCapacityReservationBillingRequestsRequestSchema: Schema<ActionDescribeCapacityReservationBillingRequestsRequest> =
  s.object<ActionDescribeCapacityReservationBillingRequestsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeCapacityReservationBillingRequests"),
        "DescribeCapacityReservationBillingRequests",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationIds: s.optional(s.array(s.string())),
      role: roleSchema,
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationIds: "CapacityReservationIds",
        role: "Role",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
