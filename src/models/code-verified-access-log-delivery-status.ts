import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code. */
export const CodeVerifiedAccessLogDeliveryStatus = {
  Success: "success",
  Failed: "failed",
} as const;
export type CodeVerifiedAccessLogDeliveryStatus =
  | (typeof CodeVerifiedAccessLogDeliveryStatus)[keyof typeof CodeVerifiedAccessLogDeliveryStatus]
  | (string & {});

export const codeVerifiedAccessLogDeliveryStatusSchema: EnumSchema<CodeVerifiedAccessLogDeliveryStatus> =
  s.enumOf<CodeVerifiedAccessLogDeliveryStatus>(CodeVerifiedAccessLogDeliveryStatus);
