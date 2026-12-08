import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionNotificationSchema, type ConnectionNotification } from "./connection-notification.js";

export type CreateVpcEndpointConnectionNotificationResult = {
  connectionNotification?: ConnectionNotification;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcEndpointConnectionNotificationResultSchema: Schema<CreateVpcEndpointConnectionNotificationResult> =
  s.object<CreateVpcEndpointConnectionNotificationResult>(
    {
      connectionNotification: s.optional(s.lazy(() => connectionNotificationSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        connectionNotification: "ConnectionNotification",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
