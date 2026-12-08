import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeVpcClassicLinkDnsSupportRequest = {
  /** @default "DescribeVpcClassicLinkDnsSupport" */
  action?: "DescribeVpcClassicLinkDnsSupport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the VPCs. */
  vpcIds?: string[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcClassicLinkDnsSupportRequestSchema: Schema<ActionDescribeVpcClassicLinkDnsSupportRequest> =
  s.object<ActionDescribeVpcClassicLinkDnsSupportRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcClassicLinkDnsSupport"), "DescribeVpcClassicLinkDnsSupport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpcIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpcIds: "VpcIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
