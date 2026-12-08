import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNatGatewaysRequest = {
  /** @default "DescribeNatGateways" */
  action?: "DescribeNatGateways";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. nat-gateway-id - The ID of the NAT gateway. state - The state of the NAT gateway
   * (pending | failed | available | deleting | deleted). subnet-id - The ID of the subnet in which
   * the NAT gateway resides. tag - The key/value combination of a tag assigned to the resource. Use
   * the tag key in the filter name and the tag value as the filter value. For example, to find all
   * resources that have a tag with the key Owner and the value TeamA, specify tag:Owner for the
   * filter name and TeamA for the filter value. tag-key - The key of a tag assigned to the
   * resource. Use this filter to find all res
   */
  filter?: Filter[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** The IDs of the NAT gateways. */
  natGatewayIds?: string[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeNatGatewaysRequestSchema: Schema<ActionDescribeNatGatewaysRequest> =
  s.object<ActionDescribeNatGatewaysRequest>(
    {
      action: s.defaulted(s.literal("DescribeNatGateways"), "DescribeNatGateways"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filter: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      natGatewayIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filter: "Filter",
        maxResults: "MaxResults",
        natGatewayIds: "NatGatewayIds",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
