import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetIpamDiscoveredResourceCidrsRequest = {
  /** @default "GetIpamDiscoveredResourceCidrs" */
  action?: "GetIpamDiscoveredResourceCidrs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A resource discovery ID. */
  ipamResourceDiscoveryId: string;
  /** A resource Region. */
  resourceRegion: string;
  /** Filters. */
  filters?: Filter[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of discovered resource CIDRs to return in one page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamDiscoveredResourceCidrsRequestSchema: Schema<ActionGetIpamDiscoveredResourceCidrsRequest> =
  s.object<ActionGetIpamDiscoveredResourceCidrsRequest>(
    {
      action: s.defaulted(s.literal("GetIpamDiscoveredResourceCidrs"), "GetIpamDiscoveredResourceCidrs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryId: s.string(),
      resourceRegion: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        resourceRegion: "ResourceRegion",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
