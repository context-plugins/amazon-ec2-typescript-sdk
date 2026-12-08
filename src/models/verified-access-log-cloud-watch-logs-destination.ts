import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessLogDeliveryStatusSchema,
  type VerifiedAccessLogDeliveryStatus,
} from "./verified-access-log-delivery-status.js";

export type VerifiedAccessLogCloudWatchLogsDestination = {
  /** Indicates whether logging is enabled. */
  enabled?: boolean;
  deliveryStatus?: VerifiedAccessLogDeliveryStatus;
  /** The ID of the CloudWatch Logs log group. */
  logGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogCloudWatchLogsDestinationSchema: Schema<VerifiedAccessLogCloudWatchLogsDestination> =
  s.object<VerifiedAccessLogCloudWatchLogsDestination>(
    {
      enabled: s.optional(s.boolean()),
      deliveryStatus: s.optional(s.lazy(() => verifiedAccessLogDeliveryStatusSchema)),
      logGroup: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        deliveryStatus: "DeliveryStatus",
        logGroup: "LogGroup",
      },
    },
    { additionalProperties: s.json() },
  );
