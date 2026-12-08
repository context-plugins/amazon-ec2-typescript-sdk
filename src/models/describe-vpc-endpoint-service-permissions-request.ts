import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeVpcEndpointServicePermissionsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the service. */
  serviceId: string;
  /**
   * The filters. principal - The ARN of the principal. principal-type - The principal type (All |
   * Service | OrganizationUnit | Account | User | Role).
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * of the initial request can be seen by sending another request with the returned NextToken
   * value. This value can be between 5 and 1,000; if MaxResults is given a value larger than 1,000,
   * only 1,000 results are returned.
   */
  maxResults?: number;
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointServicePermissionsRequestSchema: Schema<DescribeVpcEndpointServicePermissionsRequest> =
  s.object<DescribeVpcEndpointServicePermissionsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        serviceId: "ServiceId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
