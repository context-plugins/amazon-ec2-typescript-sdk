import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessLogKinesisDataFirehoseDestinationOptions = {
  /** Indicates whether logging is enabled. */
  enabled: boolean;
  /** The ID of the delivery stream. */
  deliveryStream?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema: Schema<VerifiedAccessLogKinesisDataFirehoseDestinationOptions> =
  s.object<VerifiedAccessLogKinesisDataFirehoseDestinationOptions>(
    {
      enabled: s.boolean(),
      deliveryStream: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        deliveryStream: "DeliveryStream",
      },
    },
    { additionalProperties: s.json() },
  );
