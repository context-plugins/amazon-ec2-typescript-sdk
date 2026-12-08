import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamExternalResourceVerificationTokensRequest = {
  /** @default "DescribeIpamExternalResourceVerificationTokens" */
  action?: "DescribeIpamExternalResourceVerificationTokens";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters for the request. For more information about filtering, see Filtering CLI
   * output. Available filters: ipam-arn ipam-external-resource-verification-token-arn
   * ipam-external-resource-verification-token-id ipam-id ipam-region state status token-name
   * token-value
   */
  filters?: Filter[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of tokens to return in one page of results. */
  maxResults?: number;
  /** Verification token IDs. */
  ipamExternalResourceVerificationTokenIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamExternalResourceVerificationTokensRequestSchema: Schema<ActionDescribeIpamExternalResourceVerificationTokensRequest> =
  s.object<ActionDescribeIpamExternalResourceVerificationTokensRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeIpamExternalResourceVerificationTokens"),
        "DescribeIpamExternalResourceVerificationTokens",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      ipamExternalResourceVerificationTokenIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        ipamExternalResourceVerificationTokenIds: "IpamExternalResourceVerificationTokenIds",
      },
    },
    { additionalProperties: s.json() },
  );
