import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetIpamPrefixListResolverVersionsRequest = {
  /** @default "GetIpamPrefixListResolverVersions" */
  action?: "GetIpamPrefixListResolverVersions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver whose versions you want to retrieve. */
  ipamPrefixListResolverId: string;
  /** Specific version numbers to retrieve. If not specified, all versions are returned. */
  ipamPrefixListResolverVersions?: number[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** One or more filters to limit the results. */
  filters?: Filter[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamPrefixListResolverVersionsRequestSchema: Schema<ActionGetIpamPrefixListResolverVersionsRequest> =
  s.object<ActionGetIpamPrefixListResolverVersionsRequest>(
    {
      action: s.defaulted(
        s.literal("GetIpamPrefixListResolverVersions"),
        "GetIpamPrefixListResolverVersions",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverId: s.string(),
      ipamPrefixListResolverVersions: s.optional(s.array(s.int())),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
        ipamPrefixListResolverVersions: "IpamPrefixListResolverVersions",
        maxResults: "MaxResults",
        filters: "Filters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
