import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTransitGatewayAttachmentsRequest = {
  /** @default "DescribeTransitGatewayAttachments" */
  action?: "DescribeTransitGatewayAttachments";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the attachments. */
  transitGatewayAttachmentIds?: string[];
  /**
   * One or more filters. The possible values are: association.state - The state of the association
   * (associating | associated | disassociating). association.transit-gateway-route-table-id - The
   * ID of the route table for the transit gateway. resource-id - The ID of the resource.
   * resource-owner-id - The ID of the Amazon Web Services account that owns the resource.
   * resource-type - The resource type. Valid values are vpc | vpn | direct-connect-gateway |
   * peering | connect. state - The state of the attachment. Valid values are available | deleted |
   * deleting | failed | failing | initiatingRequest | modify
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

export const actionDescribeTransitGatewayAttachmentsRequestSchema: Schema<ActionDescribeTransitGatewayAttachmentsRequest> =
  s.object<ActionDescribeTransitGatewayAttachmentsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeTransitGatewayAttachments"),
        "DescribeTransitGatewayAttachments",
      ),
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
