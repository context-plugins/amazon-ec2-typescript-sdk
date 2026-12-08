import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type GetIpamDiscoveredAccountsRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A resource discovery ID. */
  ipamResourceDiscoveryId: string;
  /** The Amazon Web Services Region that the account information is returned from. */
  discoveryRegion: string;
  /** Discovered account filters. */
  filters?: Filter[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of discovered accounts to return in one page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamDiscoveredAccountsRequestSchema: Schema<GetIpamDiscoveredAccountsRequest> =
  s.object<GetIpamDiscoveredAccountsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryId: s.string(),
      discoveryRegion: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        dryRun: "DryRun",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        discoveryRegion: "DiscoveryRegion",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
