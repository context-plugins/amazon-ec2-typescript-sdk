import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVpcEndpointConnectionNotificationRequest = {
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

export const modifyVpcEndpointConnectionNotificationRequestSchema: Schema<ModifyVpcEndpointConnectionNotificationRequest> =
  s.object<ModifyVpcEndpointConnectionNotificationRequest>(
    {
      dryRun: s.optional(s.boolean()),
      connectionNotificationId: s.string(),
      connectionNotificationArn: s.optional(s.string()),
      connectionEvents: s.optional(s.array(s.string())),
      _keysMap: {
        dryRun: "DryRun",
        connectionNotificationId: "ConnectionNotificationId",
        connectionNotificationArn: "ConnectionNotificationArn",
        connectionEvents: "ConnectionEvents",
      },
    },
    { additionalProperties: s.json() },
  );
