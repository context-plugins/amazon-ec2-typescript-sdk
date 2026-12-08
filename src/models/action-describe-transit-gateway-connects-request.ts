import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTransitGatewayConnectsRequest = {
  /** @default "DescribeTransitGatewayConnects" */
  action?: "DescribeTransitGatewayConnects";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the attachments. */
  transitGatewayAttachmentIds?: string[];
  /**
   * One or more filters. The possible values are: options.protocol - The tunnel protocol (gre).
   * state - The state of the attachment (initiating | initiatingRequest | pendingAcceptance |
   * rollingBack | pending | available | modifying | deleting | deleted | failed | rejected |
   * rejecting | failing). transit-gateway-attachment-id - The ID of the Connect attachment.
   * transit-gateway-id - The ID of the transit gateway. transport-transit-gateway-attachment-id -
   * The ID of the transit gateway attachment from which the Connect attachment was created.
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

export const actionDescribeTransitGatewayConnectsRequestSchema: Schema<ActionDescribeTransitGatewayConnectsRequest> =
  s.object<ActionDescribeTransitGatewayConnectsRequest>(
    {
      action: s.defaulted(s.literal("DescribeTransitGatewayConnects"), "DescribeTransitGatewayConnects"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayAttachmentIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayAttachmentIds: "TransitGatewayAttachmentIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
