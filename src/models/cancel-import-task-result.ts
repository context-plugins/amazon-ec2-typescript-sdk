import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelImportTaskResult = {
  /** The ID of the task being canceled. */
  importTaskId?: string;
  /** The current state of the task being canceled. */
  previousState?: string;
  /** The current state of the task being canceled. */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelImportTaskResultSchema: Schema<CancelImportTaskResult> = s.object<CancelImportTaskResult>(
  {
    importTaskId: s.optional(s.string()),
    previousState: s.optional(s.string()),
    state: s.optional(s.string()),
    _keysMap: {
      importTaskId: "ImportTaskId",
      previousState: "PreviousState",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
