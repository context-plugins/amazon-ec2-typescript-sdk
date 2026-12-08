import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamInternetRegistryAssociationsRequest = {
  /** @default "DescribeIpamInternetRegistryAssociations" */
  action?: "DescribeIpamInternetRegistryAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the internet registry associations to describe. */
  ipamInternetRegistryAssociationIds?: string[];
  /**
   * The maximum number of results to return in a single call. If not specified, all available
   * results are returned. To retrieve the remaining results, make another call with the returned
   * nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** One or more filters to apply to the results. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamInternetRegistryAssociationsRequestSchema: Schema<ActionDescribeIpamInternetRegistryAssociationsRequest> =
  s.object<ActionDescribeIpamInternetRegistryAssociationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeIpamInternetRegistryAssociations"),
        "DescribeIpamInternetRegistryAssociations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationIds: "IpamInternetRegistryAssociationIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
