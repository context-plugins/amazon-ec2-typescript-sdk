import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { classicLinkDnsSupportSchema, type ClassicLinkDnsSupport } from "./classic-link-dns-support.js";

export type DescribeVpcClassicLinkDnsSupportResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the ClassicLink DNS support status of the VPCs. */
  vpcs?: ClassicLinkDnsSupport[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcClassicLinkDnsSupportResultSchema: Schema<DescribeVpcClassicLinkDnsSupportResult> =
  s.object<DescribeVpcClassicLinkDnsSupportResult>(
    {
      nextToken: s.optional(s.string()),
      vpcs: s.optional(s.array(s.lazy(() => classicLinkDnsSupportSchema))),
      _keysMap: {
        nextToken: "NextToken",
        vpcs: "Vpcs",
      },
    },
    { additionalProperties: s.json() },
  );
