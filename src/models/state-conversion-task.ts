import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the conversion task. */
export const StateConversionTask = {
  Active: "active",
  Cancelling: "cancelling",
  Cancelled: "cancelled",
  Completed: "completed",
} as const;
export type StateConversionTask =
  | (typeof StateConversionTask)[keyof typeof StateConversionTask]
  | (string & {});

export const stateConversionTaskSchema: EnumSchema<StateConversionTask> =
  s.enumOf<StateConversionTask>(StateConversionTask);
