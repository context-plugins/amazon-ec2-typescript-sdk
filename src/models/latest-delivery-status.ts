import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the most recent export delivery. */
export const LatestDeliveryStatus = {
  Pending: "pending",
  InProgress: "in-progress",
  Delivered: "delivered",
  Failed: "failed",
} as const;
export type LatestDeliveryStatus =
  | (typeof LatestDeliveryStatus)[keyof typeof LatestDeliveryStatus]
  | (string & {});

export const latestDeliveryStatusSchema: EnumSchema<LatestDeliveryStatus> =
  s.enumOf<LatestDeliveryStatus>(LatestDeliveryStatus);
