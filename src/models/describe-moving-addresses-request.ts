import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeMovingAddressesRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** One or more Elastic IP addresses. */
  publicIps?: string[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * One or more filters. moving-status - The status of the Elastic IP address (MovingToVpc |
   * RestoringToClassic).
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * of the initial request can be seen by sending another request with the returned NextToken
   * value. This value can be between 5 and 1000; if MaxResults is given a value outside of this
   * range, an error is returned. Default: If no value is provided, the default is 1000.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMovingAddressesRequestSchema: Schema<DescribeMovingAddressesRequest> =
  s.object<DescribeMovingAddressesRequest>(
    {
      dryRun: s.optional(s.boolean()),
      publicIps: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      _keysMap: {
        dryRun: "DryRun",
        publicIps: "PublicIps",
        nextToken: "NextToken",
        filters: "Filters",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
