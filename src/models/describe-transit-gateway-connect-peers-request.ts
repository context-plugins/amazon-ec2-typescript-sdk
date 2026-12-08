import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeTransitGatewayConnectPeersRequest = {
  /** The IDs of the Connect peers. */
  transitGatewayConnectPeerIds?: string[];
  /**
   * One or more filters. The possible values are: state - The state of the Connect peer (pending |
   * available | deleting | deleted). transit-gateway-attachment-id - The ID of the attachment.
   * transit-gateway-connect-peer-id - The ID of the Connect peer.
   */
  filters?: Filter[];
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

export const describeTransitGatewayConnectPeersRequestSchema: Schema<DescribeTransitGatewayConnectPeersRequest> =
  s.object<DescribeTransitGatewayConnectPeersRequest>(
    {
      transitGatewayConnectPeerIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayConnectPeerIds: "TransitGatewayConnectPeerIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
