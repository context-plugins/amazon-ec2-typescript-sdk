import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetIpamDiscoveredPublicAddressesRequest = {
  /** @default "GetIpamDiscoveredPublicAddresses" */
  action?: "GetIpamDiscoveredPublicAddresses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** An IPAM resource discovery ID. */
  ipamResourceDiscoveryId: string;
  /** The Amazon Web Services Region for the IP address. */
  addressRegion: string;
  /** Filters. */
  filters?: Filter[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of IPAM discovered public addresses to return in one page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamDiscoveredPublicAddressesRequestSchema: Schema<ActionGetIpamDiscoveredPublicAddressesRequest> =
  s.object<ActionGetIpamDiscoveredPublicAddressesRequest>(
    {
      action: s.defaulted(s.literal("GetIpamDiscoveredPublicAddresses"), "GetIpamDiscoveredPublicAddresses"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryId: s.string(),
      addressRegion: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        addressRegion: "AddressRegion",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
