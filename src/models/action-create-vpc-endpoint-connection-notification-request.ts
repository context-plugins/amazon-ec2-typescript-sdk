import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateVpcEndpointConnectionNotificationRequest = {
  /** @default "CreateVpcEndpointConnectionNotification" */
  action?: "CreateVpcEndpointConnectionNotification";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the endpoint service. */
  serviceId?: string;
  /** The ID of the endpoint. */
  vpcEndpointId?: string;
  /** The ARN of the SNS topic for the notifications. */
  connectionNotificationArn: string;
  /**
   * The endpoint events for which to receive notifications. Valid values are Accept, Connect,
   * Delete, and Reject.
   */
  connectionEvents: string[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpcEndpointConnectionNotificationRequestSchema: Schema<ActionCreateVpcEndpointConnectionNotificationRequest> =
  s.object<ActionCreateVpcEndpointConnectionNotificationRequest>(
    {
      action: s.defaulted(
        s.literal("CreateVpcEndpointConnectionNotification"),
        "CreateVpcEndpointConnectionNotification",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceId: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      connectionNotificationArn: s.string(),
      connectionEvents: s.array(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceId: "ServiceId",
        vpcEndpointId: "VpcEndpointId",
        connectionNotificationArn: "ConnectionNotificationArn",
        connectionEvents: "ConnectionEvents",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
