import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCapacityBlockExtensionHistoryRequest = {
  /** @default "DescribeCapacityBlockExtensionHistory" */
  action?: "DescribeCapacityBlockExtensionHistory";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of Capacity Block reservations that you want to display the history for. */
  capacityReservationIds?: string[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * One or more filters availability-zone - The Availability Zone of the extension.
   * availability-zone-id - The Availability Zone ID of the extension.
   * capacity-block-extension-offering-id - The ID of the extension offering.
   * capacity-block-extension-status - The status of the extension (payment-pending | payment-failed
   * | payment-succeeded). capacity-reservation-id - The reservation ID of the extension.
   * instance-type - The instance type of the extension.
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

export const actionDescribeCapacityBlockExtensionHistoryRequestSchema: Schema<ActionDescribeCapacityBlockExtensionHistoryRequest> =
  s.object<ActionDescribeCapacityBlockExtensionHistoryRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeCapacityBlockExtensionHistory"),
        "DescribeCapacityBlockExtensionHistory",
      ),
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
