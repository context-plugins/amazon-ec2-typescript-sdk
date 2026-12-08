import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcsRequest = {
  /** @default "DescribeVpcs" */
  action?: "DescribeVpcs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The filters. cidr - The primary IPv4 CIDR block of the VPC. The CIDR block you specify must
   * exactly match the VPC's CIDR block for information to be returned for the VPC. Must contain the
   * slash followed by one or two digits (for example, /28). cidr-block-association.cidr-block - An
   * IPv4 CIDR block associated with the VPC. cidr-block-association.association-id - The
   * association ID for an IPv4 CIDR block associated with the VPC. cidr-block-association.state -
   * The state of an IPv4 CIDR block associated with the VPC. dhcp-options-id - The ID of a set of
   * DHCP options. ipv6-cidr-block-association.ip
   */
  filters?: Filter[];
  /** The IDs of the VPCs. */
  vpcIds?: string[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcsRequestSchema: Schema<ActionDescribeVpcsRequest> =
  s.object<ActionDescribeVpcsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcs"), "DescribeVpcs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      vpcIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        vpcIds: "VpcIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
