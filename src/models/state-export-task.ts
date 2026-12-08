import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the export task. */
export const StateExportTask = {
  Active: "active",
  Cancelling: "cancelling",
  Cancelled: "cancelled",
  Completed: "completed",
} as const;
export type StateExportTask = (typeof StateExportTask)[keyof typeof StateExportTask] | (string & {});

export const stateExportTaskSchema: EnumSchema<StateExportTask> = s.enumOf<StateExportTask>(StateExportTask);
