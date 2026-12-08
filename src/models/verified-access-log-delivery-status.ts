import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeVerifiedAccessLogDeliveryStatusSchema,
  type CodeVerifiedAccessLogDeliveryStatus,
} from "./code-verified-access-log-delivery-status.js";

export type VerifiedAccessLogDeliveryStatus = {
  /** The status code. */
  code?: CodeVerifiedAccessLogDeliveryStatus;
  /** The status message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogDeliveryStatusSchema: Schema<VerifiedAccessLogDeliveryStatus> =
  s.object<VerifiedAccessLogDeliveryStatus>(
    {
      code: s.optional(s.lazy(() => codeVerifiedAccessLogDeliveryStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
