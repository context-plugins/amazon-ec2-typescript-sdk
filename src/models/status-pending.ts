import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the allocation (updating during reclamation, active when complete). */
export const StatusPending = {
  Pending: "pending",
  Active: "active",
  Updating: "updating",
  Canceling: "canceling",
  Canceled: "canceled",
  Failed: "failed",
} as const;
export type StatusPending = (typeof StatusPending)[keyof typeof StatusPending] | (string & {});

export const statusPendingSchema: EnumSchema<StatusPending> = s.enumOf<StatusPending>(StatusPending);
