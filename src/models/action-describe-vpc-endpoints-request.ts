import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcEndpointsRequest = {
  /** @default "DescribeVpcEndpoints" */
  action?: "DescribeVpcEndpoints";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the VPC endpoints. */
  vpcEndpointIds?: string[];
  /**
   * The filters. ip-address-type - The IP address type (ipv4 | ipv6). service-name - The name of
   * the service. service-region - The Region of the service. tag: - The key/value combination of a
   * tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   * filter value. For example, to find all resources that have a tag with the key Owner and the
   * value TeamA, specify tag:Owner for the filter name and TeamA for the filter value. tag-key -
   * The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag
   * with a specific key, regardless of the ta
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. The request returns a token that you
   * can specify in a subsequent call to get the next set of results. Constraint: If the value is
   * greater than 1,000, we return only 1,000 items.
   */
  maxResults?: number;
  /** The token for the next set of items to return. (You received this token from a prior call.) */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcEndpointsRequestSchema: Schema<ActionDescribeVpcEndpointsRequest> =
  s.object<ActionDescribeVpcEndpointsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcEndpoints"), "DescribeVpcEndpoints"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcEndpointIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcEndpointIds: "VpcEndpointIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
