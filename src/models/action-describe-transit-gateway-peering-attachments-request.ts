import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTransitGatewayPeeringAttachmentsRequest = {
  /** @default "DescribeTransitGatewayPeeringAttachments" */
  action?: "DescribeTransitGatewayPeeringAttachments";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** One or more IDs of the transit gateway peering attachments. */
  transitGatewayAttachmentIds?: string[];
  /**
   * One or more filters. The possible values are: transit-gateway-attachment-id - The ID of the
   * transit gateway attachment. local-owner-id - The ID of your Amazon Web Services account.
   * remote-owner-id - The ID of the Amazon Web Services account in the remote Region that owns the
   * transit gateway. state - The state of the peering attachment. Valid values are available |
   * deleted | deleting | failed | failing | initiatingRequest | modifying | pendingAcceptance |
   * pending | rollingBack | rejected | rejecting). tag: - The key/value combination of a tag
   * assigned to the resource. Use the tag key in the fil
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

export const actionDescribeTransitGatewayPeeringAttachmentsRequestSchema: Schema<ActionDescribeTransitGatewayPeeringAttachmentsRequest> =
  s.object<ActionDescribeTransitGatewayPeeringAttachmentsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeTransitGatewayPeeringAttachments"),
        "DescribeTransitGatewayPeeringAttachments",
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
