import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  instanceTypeVariantBbizvlSchema,
  type InstanceTypeVariantBbizvl,
} from "./instance-type-variant-bbizvl.js";

export type ActionDescribeSpotPriceHistoryRequest = {
  /** @default "DescribeSpotPriceHistory" */
  action?: "DescribeSpotPriceHistory";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Filters the results by the specified ID of the Availability Zone. Either AvailabilityZone or
   * AvailabilityZoneId can be specified, but not both
   */
  availabilityZoneId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The date and time, up to the past 90 days, from which to start retrieving the price history
   * data, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ).
   */
  startTime?: Date;
  /**
   * The date and time, up to the current date, from which to stop retrieving the price history
   * data, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ).
   */
  endTime?: Date;
  /** Filters the results by the specified instance types. */
  instanceTypes?: InstanceTypeVariantBbizvl[];
  /** Filters the results by the specified basic product descriptions. */
  productDescriptions?: string[];
  /**
   * The filters. availability-zone - The Availability Zone for which prices should be returned.
   * availability-zone-id - The ID of the Availability Zone for which prices should be returned.
   * instance-type - The type of instance (for example, m3.medium). product-description - The
   * product description for the Spot price (Linux/UNIX | Red Hat Enterprise Linux | SUSE Linux |
   * Windows | Linux/UNIX (Amazon VPC) | Red Hat Enterprise Linux (Amazon VPC) | SUSE Linux (Amazon
   * VPC) | Windows (Amazon VPC)). spot-price - The Spot price. The value must match exactly (or use
   * wildcards; greater than or less than compar
   */
  filters?: Filter[];
  /**
   * Filters the results by the specified Availability Zone. Either AvailabilityZone or
   * AvailabilityZoneId can be specified, but not both
   */
  availabilityZone?: string;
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

export const actionDescribeSpotPriceHistoryRequestSchema: Schema<ActionDescribeSpotPriceHistoryRequest> =
  s.object<ActionDescribeSpotPriceHistoryRequest>(
    {
      action: s.defaulted(s.literal("DescribeSpotPriceHistory"), "DescribeSpotPriceHistory"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZoneId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      instanceTypes: s.optional(s.array(s.lazy(() => instanceTypeVariantBbizvlSchema))),
      productDescriptions: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      availabilityZone: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZoneId: "AvailabilityZoneId",
        dryRun: "DryRun",
        startTime: "StartTime",
        endTime: "EndTime",
        instanceTypes: "InstanceTypes",
        productDescriptions: "ProductDescriptions",
        filters: "Filters",
        availabilityZone: "AvailabilityZone",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
