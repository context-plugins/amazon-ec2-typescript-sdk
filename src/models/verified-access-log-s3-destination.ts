import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessLogDeliveryStatusSchema,
  type VerifiedAccessLogDeliveryStatus,
} from "./verified-access-log-delivery-status.js";

export type VerifiedAccessLogS3Destination = {
  /** Indicates whether logging is enabled. */
  enabled?: boolean;
  deliveryStatus?: VerifiedAccessLogDeliveryStatus;
  /** The bucket name. */
  bucketName?: string;
  /** The bucket prefix. */
  prefix?: string;
  /** The Amazon Web Services account number that owns the bucket. */
  bucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogS3DestinationSchema: Schema<VerifiedAccessLogS3Destination> =
  s.object<VerifiedAccessLogS3Destination>(
    {
      enabled: s.optional(s.boolean()),
      deliveryStatus: s.optional(s.lazy(() => verifiedAccessLogDeliveryStatusSchema)),
      bucketName: s.optional(s.string()),
      prefix: s.optional(s.string()),
      bucketOwner: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        deliveryStatus: "DeliveryStatus",
        bucketName: "BucketName",
        prefix: "Prefix",
        bucketOwner: "BucketOwner",
      },
    },
    { additionalProperties: s.json() },
  );
