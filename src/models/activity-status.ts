import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The progress of the EC2 Fleet. For fleets of type instant, the status is fulfilled after all
 * requests are placed, regardless of whether target capacity is met (this is the only possible
 * status for instant fleets). For fleets of type request or maintain, the status is
 * pending_fulfillment after all requests are placed, fulfilled when the fleet size meets or exceeds
 * target capacity, pending_termination while instances are terminating when fleet size is
 * decreased, and error if there's an error.
 */
export const ActivityStatus = {
  Error: "error",
  PendingFulfillment: "pending_fulfillment",
  PendingTermination: "pending_termination",
  Fulfilled: "fulfilled",
} as const;
export type ActivityStatus = (typeof ActivityStatus)[keyof typeof ActivityStatus] | (string & {});

export const activityStatusSchema: EnumSchema<ActivityStatus> = s.enumOf<ActivityStatus>(ActivityStatus);
