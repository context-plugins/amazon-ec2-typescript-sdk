import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the instance. */
export const Name = {
  Pending: "pending",
  Running: "running",
  ShuttingDown: "shutting-down",
  Terminated: "terminated",
  Stopping: "stopping",
  Stopped: "stopped",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
