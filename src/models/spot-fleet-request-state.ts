import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Spot Fleet request. */
export const SpotFleetRequestState = {
  Submitted: "submitted",
  Active: "active",
  Cancelled: "cancelled",
  Failed: "failed",
  CancelledRunning: "cancelled_running",
  CancelledTerminating: "cancelled_terminating",
  Modifying: "modifying",
} as const;
export type SpotFleetRequestState =
  | (typeof SpotFleetRequestState)[keyof typeof SpotFleetRequestState]
  | (string & {});

export const spotFleetRequestStateSchema: EnumSchema<SpotFleetRequestState> =
  s.enumOf<SpotFleetRequestState>(SpotFleetRequestState);
