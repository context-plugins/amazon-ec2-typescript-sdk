import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the allocation (updating during reclamation, active when complete). */
export const Status = {
  Pending: "pending",
  Active: "active",
  Updating: "updating",
  Canceling: "canceling",
  Canceled: "canceled",
  Failed: "failed",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
