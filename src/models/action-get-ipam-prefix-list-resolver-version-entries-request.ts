import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetIpamPrefixListResolverVersionEntriesRequest = {
  /** @default "GetIpamPrefixListResolverVersionEntries" */
  action?: "GetIpamPrefixListResolverVersionEntries";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver whose version entries you want to retrieve. */
  ipamPrefixListResolverId: string;
  /**
   * The version number of the resolver for which to retrieve CIDR entries. If not specified, the
   * latest version is used.
   */
  ipamPrefixListResolverVersion: number;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamPrefixListResolverVersionEntriesRequestSchema: Schema<ActionGetIpamPrefixListResolverVersionEntriesRequest> =
  s.object<ActionGetIpamPrefixListResolverVersionEntriesRequest>(
    {
      action: s.defaulted(
        s.literal("GetIpamPrefixListResolverVersionEntries"),
        "GetIpamPrefixListResolverVersionEntries",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverId: s.string(),
      ipamPrefixListResolverVersion: s.int(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
        ipamPrefixListResolverVersion: "IpamPrefixListResolverVersion",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
