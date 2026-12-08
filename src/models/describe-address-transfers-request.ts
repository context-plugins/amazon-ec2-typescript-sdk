import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAddressTransfersRequest = {
  /** The allocation IDs of Elastic IP addresses. */
  allocationIds?: string[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of address transfers to return in one page of results. */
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

export const describeAddressTransfersRequestSchema: Schema<DescribeAddressTransfersRequest> =
  s.object<DescribeAddressTransfersRequest>(
    {
      allocationIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        allocationIds: "AllocationIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
