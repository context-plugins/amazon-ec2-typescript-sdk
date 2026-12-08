import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNetworkAclsRequest = {
  /** @default "DescribeNetworkAcls" */
  action?: "DescribeNetworkAcls";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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
  /** The IDs of the network ACLs. */
  networkAclIds?: string[];
  /**
   * The filters. association.association-id - The ID of an association ID for the ACL.
   * association.network-acl-id - The ID of the network ACL involved in the association.
   * association.subnet-id - The ID of the subnet involved in the association. default - Indicates
   * whether the ACL is the default network ACL for the VPC. entry.cidr - The IPv4 CIDR range
   * specified in the entry. entry.icmp.code - The ICMP code specified in the entry, if any.
   * entry.icmp.type - The ICMP type specified in the entry, if any. entry.ipv6-cidr - The IPv6 CIDR
   * range specified in the entry. entry.port-range.from - The start of
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeNetworkAclsRequestSchema: Schema<ActionDescribeNetworkAclsRequest> =
  s.object<ActionDescribeNetworkAclsRequest>(
    {
      action: s.defaulted(s.literal("DescribeNetworkAcls"), "DescribeNetworkAcls"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      networkAclIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        networkAclIds: "NetworkAclIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
