import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Spot Instance request. */
export const StateCancelledSpotInstanceRequest = {
  Active: "active",
  Open: "open",
  Closed: "closed",
  Cancelled: "cancelled",
  Completed: "completed",
} as const;
export type StateCancelledSpotInstanceRequest =
  | (typeof StateCancelledSpotInstanceRequest)[keyof typeof StateCancelledSpotInstanceRequest]
  | (string & {});

export const stateCancelledSpotInstanceRequestSchema: EnumSchema<StateCancelledSpotInstanceRequest> =
  s.enumOf<StateCancelledSpotInstanceRequest>(StateCancelledSpotInstanceRequest);
