import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamResourceDiscoveriesRequest = {
  /** @default "DescribeIpamResourceDiscoveries" */
  action?: "DescribeIpamResourceDiscoveries";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IPAM resource discovery IDs. */
  ipamResourceDiscoveryIds?: string[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of resource discoveries to return in one page of results. */
  maxResults?: number;
  /** The resource discovery filters. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamResourceDiscoveriesRequestSchema: Schema<ActionDescribeIpamResourceDiscoveriesRequest> =
  s.object<ActionDescribeIpamResourceDiscoveriesRequest>(
    {
      action: s.defaulted(s.literal("DescribeIpamResourceDiscoveries"), "DescribeIpamResourceDiscoveries"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamResourceDiscoveryIds: "IpamResourceDiscoveryIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
