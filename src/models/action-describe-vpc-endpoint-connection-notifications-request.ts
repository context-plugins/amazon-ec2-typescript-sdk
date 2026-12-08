import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcEndpointConnectionNotificationsRequest = {
  /** @default "DescribeVpcEndpointConnectionNotifications" */
  action?: "DescribeVpcEndpointConnectionNotifications";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the notification. */
  connectionNotificationId?: string;
  /**
   * The filters. connection-notification-arn - The ARN of the SNS topic for the notification.
   * connection-notification-id - The ID of the notification. connection-notification-state - The
   * state of the notification (Enabled | Disabled). connection-notification-type - The type of
   * notification (Topic). service-id - The ID of the endpoint service. vpc-endpoint-id - The ID of
   * the VPC endpoint.
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another request with the returned NextToken value.
   */
  maxResults?: number;
  /** The token to request the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcEndpointConnectionNotificationsRequestSchema: Schema<ActionDescribeVpcEndpointConnectionNotificationsRequest> =
  s.object<ActionDescribeVpcEndpointConnectionNotificationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeVpcEndpointConnectionNotifications"),
        "DescribeVpcEndpointConnectionNotifications",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      connectionNotificationId: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        connectionNotificationId: "ConnectionNotificationId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
