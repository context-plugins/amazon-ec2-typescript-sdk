import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the Spot Fleet request. */
export const CurrentSpotFleetRequestState = {
  Submitted: "submitted",
  Active: "active",
  Cancelled: "cancelled",
  Failed: "failed",
  CancelledRunning: "cancelled_running",
  CancelledTerminating: "cancelled_terminating",
  Modifying: "modifying",
} as const;
export type CurrentSpotFleetRequestState =
  | (typeof CurrentSpotFleetRequestState)[keyof typeof CurrentSpotFleetRequestState]
  | (string & {});

export const currentSpotFleetRequestStateSchema: EnumSchema<CurrentSpotFleetRequestState> =
  s.enumOf<CurrentSpotFleetRequestState>(CurrentSpotFleetRequestState);
