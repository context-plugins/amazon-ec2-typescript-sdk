import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskSchema, type ExportTask } from "./export-task.js";

export type CreateInstanceExportTaskResult = {
  exportTask?: ExportTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceExportTaskResultSchema: Schema<CreateInstanceExportTaskResult> =
  s.object<CreateInstanceExportTaskResult>(
    {
      exportTask: s.optional(s.lazy(() => exportTaskSchema)),
      _keysMap: {
        exportTask: "ExportTask",
      },
    },
    { additionalProperties: s.json() },
  );
