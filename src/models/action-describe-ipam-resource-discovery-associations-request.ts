import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamResourceDiscoveryAssociationsRequest = {
  /** @default "DescribeIpamResourceDiscoveryAssociations" */
  action?: "DescribeIpamResourceDiscoveryAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The resource discovery association IDs. */
  ipamResourceDiscoveryAssociationIds?: string[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of resource discovery associations to return in one page of results. */
  maxResults?: number;
  /** The resource discovery association filters. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamResourceDiscoveryAssociationsRequestSchema: Schema<ActionDescribeIpamResourceDiscoveryAssociationsRequest> =
  s.object<ActionDescribeIpamResourceDiscoveryAssociationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeIpamResourceDiscoveryAssociations"),
        "DescribeIpamResourceDiscoveryAssociations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryAssociationIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamResourceDiscoveryAssociationIds: "IpamResourceDiscoveryAssociationIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
