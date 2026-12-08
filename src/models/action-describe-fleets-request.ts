import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeFleetsRequest = {
  /** @default "DescribeFleets" */
  action?: "DescribeFleets";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The IDs of the EC2 Fleets. If a fleet is of type instant, you must specify the fleet ID,
   * otherwise it does not appear in the response.
   */
  fleetIds?: string[];
  /**
   * The filters. activity-status - The progress of the EC2 Fleet ( error | pending-fulfillment |
   * pending-termination | fulfilled). excess-capacity-termination-policy - Indicates whether to
   * terminate running instances if the target capacity is decreased below the current EC2 Fleet
   * size (true | false). fleet-state - The state of the EC2 Fleet (submitted | active | deleted |
   * failed | deleted-running | deleted-terminating | modifying). replace-unhealthy-instances -
   * Indicates whether EC2 Fleet should replace unhealthy instances (true | false). type - The type
   * of request (instant | request | maintain).
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeFleetsRequestSchema: Schema<ActionDescribeFleetsRequest> =
  s.object<ActionDescribeFleetsRequest>(
    {
      action: s.defaulted(s.literal("DescribeFleets"), "DescribeFleets"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      fleetIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        fleetIds: "FleetIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
