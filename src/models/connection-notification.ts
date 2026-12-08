import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionNotificationStateSchema,
  type ConnectionNotificationState,
} from "./connection-notification-state.js";
import {
  connectionNotificationTypeSchema,
  type ConnectionNotificationType,
} from "./connection-notification-type.js";

export type ConnectionNotification = {
  /** The ID of the notification. */
  connectionNotificationId?: string;
  /** The ID of the endpoint service. */
  serviceId?: string;
  /** The ID of the VPC endpoint. */
  vpcEndpointId?: string;
  /** The type of notification. */
  connectionNotificationType?: ConnectionNotificationType;
  /** The ARN of the SNS topic for the notification. */
  connectionNotificationArn?: string;
  /** The events for the notification. Valid values are Accept, Connect, Delete, and Reject. */
  connectionEvents?: string[];
  /** The state of the notification. */
  connectionNotificationState?: ConnectionNotificationState;
  /** The Region for the endpoint service. */
  serviceRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionNotificationSchema: Schema<ConnectionNotification> = s.object<ConnectionNotification>(
  {
    connectionNotificationId: s.optional(s.string()),
    serviceId: s.optional(s.string()),
    vpcEndpointId: s.optional(s.string()),
    connectionNotificationType: s.optional(s.lazy(() => connectionNotificationTypeSchema)),
    connectionNotificationArn: s.optional(s.string()),
    connectionEvents: s.optional(s.array(s.string())),
    connectionNotificationState: s.optional(s.lazy(() => connectionNotificationStateSchema)),
    serviceRegion: s.optional(s.string()),
    _keysMap: {
      connectionNotificationId: "ConnectionNotificationId",
      serviceId: "ServiceId",
      vpcEndpointId: "VpcEndpointId",
      connectionNotificationType: "ConnectionNotificationType",
      connectionNotificationArn: "ConnectionNotificationArn",
      connectionEvents: "ConnectionEvents",
      connectionNotificationState: "ConnectionNotificationState",
      serviceRegion: "ServiceRegion",
    },
  },
  { additionalProperties: s.json() },
);
