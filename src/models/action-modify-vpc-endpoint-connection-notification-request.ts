import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVpcEndpointConnectionNotificationRequest = {
  /** @default "ModifyVpcEndpointConnectionNotification" */
  action?: "ModifyVpcEndpointConnectionNotification";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the notification. */
  connectionNotificationId: string;
  /** The ARN for the SNS topic for the notification. */
  connectionNotificationArn?: string;
  /** The events for the endpoint. Valid values are Accept, Connect, Delete, and Reject. */
  connectionEvents?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcEndpointConnectionNotificationRequestSchema: Schema<ActionModifyVpcEndpointConnectionNotificationRequest> =
  s.object<ActionModifyVpcEndpointConnectionNotificationRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVpcEndpointConnectionNotification"),
        "ModifyVpcEndpointConnectionNotification",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      connectionNotificationId: s.string(),
      connectionNotificationArn: s.optional(s.string()),
      connectionEvents: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        connectionNotificationId: "ConnectionNotificationId",
        connectionNotificationArn: "ConnectionNotificationArn",
        connectionEvents: "ConnectionEvents",
      },
    },
    { additionalProperties: s.json() },
  );
