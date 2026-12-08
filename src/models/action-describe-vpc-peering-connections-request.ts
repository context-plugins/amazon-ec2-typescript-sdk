import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcPeeringConnectionsRequest = {
  /** @default "DescribeVpcPeeringConnections" */
  action?: "DescribeVpcPeeringConnections";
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
  /**
   * The IDs of the VPC peering connections. Default: Describes all your VPC peering connections.
   */
  vpcPeeringConnectionIds?: string[];
  /**
   * The filters. accepter-vpc-info.cidr-block - The IPv4 CIDR block of the accepter VPC.
   * accepter-vpc-info.owner-id - The ID of the Amazon Web Services account that owns the accepter
   * VPC. accepter-vpc-info.vpc-id - The ID of the accepter VPC. expiration-time - The expiration
   * date and time for the VPC peering connection. requester-vpc-info.cidr-block - The IPv4 CIDR
   * block of the requester's VPC. requester-vpc-info.owner-id - The ID of the Amazon Web Services
   * account that owns the requester VPC. requester-vpc-info.vpc-id - The ID of the requester VPC.
   * status-code - The status of the VPC peering conn
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcPeeringConnectionsRequestSchema: Schema<ActionDescribeVpcPeeringConnectionsRequest> =
  s.object<ActionDescribeVpcPeeringConnectionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcPeeringConnections"), "DescribeVpcPeeringConnections"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      vpcPeeringConnectionIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        vpcPeeringConnectionIds: "VpcPeeringConnectionIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
