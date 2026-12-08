import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVerifiedAccessEndpointsRequest = {
  /** @default "DescribeVerifiedAccessEndpoints" */
  action?: "DescribeVerifiedAccessEndpoints";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access endpoint. */
  verifiedAccessEndpointIds?: string[];
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId?: string;
  /** The ID of the Verified Access group. */
  verifiedAccessGroupId?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** One or more filters. Filter names and values are case-sensitive. */
  filters?: Filter[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVerifiedAccessEndpointsRequestSchema: Schema<ActionDescribeVerifiedAccessEndpointsRequest> =
  s.object<ActionDescribeVerifiedAccessEndpointsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVerifiedAccessEndpoints"), "DescribeVerifiedAccessEndpoints"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessEndpointIds: s.optional(s.array(s.string())),
      verifiedAccessInstanceId: s.optional(s.string()),
      verifiedAccessGroupId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessEndpointIds: "VerifiedAccessEndpointIds",
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        verifiedAccessGroupId: "VerifiedAccessGroupId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
