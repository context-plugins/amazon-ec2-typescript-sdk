import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type GetIpamDiscoveredRoutesRequest = {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM resource discovery. */
  ipamResourceDiscoveryId: string;
  /** The Amazon Web Services Region to retrieve discovered routes for. */
  resourceRegion: string;
  /** One or more filters to apply to the results. */
  filters?: Filter[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return in a single call. If not specified, all available
   * results are returned. To retrieve the remaining results, make another call with the returned
   * nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamDiscoveredRoutesRequestSchema: Schema<GetIpamDiscoveredRoutesRequest> =
  s.object<GetIpamDiscoveredRoutesRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryId: s.string(),
      resourceRegion: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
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
