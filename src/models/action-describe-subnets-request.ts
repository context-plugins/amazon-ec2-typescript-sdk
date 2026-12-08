import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSubnetsRequest = {
  /** @default "DescribeSubnets" */
  action?: "DescribeSubnets";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The filters. availability-zone - The Availability Zone for the subnet. You can also use
   * availabilityZone as the filter name. availability-zone-id - The ID of the Availability Zone for
   * the subnet. You can also use availabilityZoneId as the filter name. available-ip-address-count
   * - The number of IPv4 addresses in the subnet that are available. cidr-block - The IPv4 CIDR
   * block of the subnet. The CIDR block you specify must exactly match the subnet's CIDR block for
   * information to be returned for the subnet. You can also use cidr or cidrBlock as the filter
   * names. customer-owned-ipv4-pool - The cust
   */
  filters?: Filter[];
  /** The IDs of the subnets. Default: Describes all your subnets. */
  subnetIds?: string[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSubnetsRequestSchema: Schema<ActionDescribeSubnetsRequest> =
  s.object<ActionDescribeSubnetsRequest>(
    {
      action: s.defaulted(s.literal("DescribeSubnets"), "DescribeSubnets"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      subnetIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        subnetIds: "SubnetIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
