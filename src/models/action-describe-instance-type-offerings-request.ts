import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { locationTypeSchema, type LocationType } from "./location-type.js";

export type ActionDescribeInstanceTypeOfferingsRequest = {
  /** @default "DescribeInstanceTypeOfferings" */
  action?: "DescribeInstanceTypeOfferings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The location type. availability-zone - The Availability Zone. When you specify a location
   * filter, it must be an Availability Zone for the current Region. availability-zone-id - The AZ
   * ID. When you specify a location filter, it must be an AZ ID for the current Region. outpost -
   * The Outpost ARN. When you specify a location filter, it must be an Outpost ARN for the current
   * Region. region - The current Region. If you specify a location filter, it must match the
   * current Region.
   */
  locationType?: LocationType;
  /**
   * One or more filters. Filter names and values are case-sensitive. instance-type - The instance
   * type. For a list of possible values, see Instance. location - The location. For a list of
   * possible identifiers, see Regions and Zones.
   */
  filters?: Filter[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceTypeOfferingsRequestSchema: Schema<ActionDescribeInstanceTypeOfferingsRequest> =
  s.object<ActionDescribeInstanceTypeOfferingsRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceTypeOfferings"), "DescribeInstanceTypeOfferings"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      locationType: s.optional(s.lazy(() => locationTypeSchema)),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        locationType: "LocationType",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
