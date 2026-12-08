import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessLogDeliveryStatusSchema,
  type VerifiedAccessLogDeliveryStatus,
} from "./verified-access-log-delivery-status.js";

export type VerifiedAccessLogKinesisDataFirehoseDestination = {
  /** Indicates whether logging is enabled. */
  enabled?: boolean;
  deliveryStatus?: VerifiedAccessLogDeliveryStatus;
  /** The ID of the delivery stream. */
  deliveryStream?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogKinesisDataFirehoseDestinationSchema: Schema<VerifiedAccessLogKinesisDataFirehoseDestination> =
  s.object<VerifiedAccessLogKinesisDataFirehoseDestination>(
    {
      enabled: s.optional(s.boolean()),
      deliveryStatus: s.optional(s.lazy(() => verifiedAccessLogDeliveryStatusSchema)),
      deliveryStream: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        deliveryStatus: "DeliveryStatus",
        deliveryStream: "DeliveryStream",
      },
    },
    { additionalProperties: s.json() },
  );
