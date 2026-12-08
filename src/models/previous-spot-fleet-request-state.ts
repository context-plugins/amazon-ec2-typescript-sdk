import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The previous state of the Spot Fleet request. */
export const PreviousSpotFleetRequestState = {
  Submitted: "submitted",
  Active: "active",
  Cancelled: "cancelled",
  Failed: "failed",
  CancelledRunning: "cancelled_running",
  CancelledTerminating: "cancelled_terminating",
  Modifying: "modifying",
} as const;
export type PreviousSpotFleetRequestState =
  | (typeof PreviousSpotFleetRequestState)[keyof typeof PreviousSpotFleetRequestState]
  | (string & {});

export const previousSpotFleetRequestStateSchema: EnumSchema<PreviousSpotFleetRequestState> =
  s.enumOf<PreviousSpotFleetRequestState>(PreviousSpotFleetRequestState);
