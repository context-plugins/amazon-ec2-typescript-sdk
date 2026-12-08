import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the task. */
export const StateBundleTask = {
  Pending: "pending",
  WaitingForShutdown: "waiting-for-shutdown",
  Bundling: "bundling",
  Storing: "storing",
  Cancelling: "cancelling",
  Complete: "complete",
  Failed: "failed",
} as const;
export type StateBundleTask = (typeof StateBundleTask)[keyof typeof StateBundleTask] | (string & {});

export const stateBundleTaskSchema: EnumSchema<StateBundleTask> = s.enumOf<StateBundleTask>(StateBundleTask);
