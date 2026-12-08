import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVerifiedAccessEndpointTargetsRequest = {
  /** The ID of the network CIDR endpoint. */
  verifiedAccessEndpointId: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVerifiedAccessEndpointTargetsRequestSchema: Schema<GetVerifiedAccessEndpointTargetsRequest> =
  s.object<GetVerifiedAccessEndpointTargetsRequest>(
    {
      verifiedAccessEndpointId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        verifiedAccessEndpointId: "VerifiedAccessEndpointId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
