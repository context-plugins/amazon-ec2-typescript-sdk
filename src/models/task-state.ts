import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the task. */
export const TaskState = {
  Successful: "successful",
  Failed: "failed",
  InProgress: "in-progress",
  Pending: "pending",
} as const;
export type TaskState = (typeof TaskState)[keyof typeof TaskState] | (string & {});

export const taskStateSchema: EnumSchema<TaskState> = s.enumOf<TaskState>(TaskState);
