import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskSchema, type ExportTask } from "./export-task.js";

export type DescribeExportTasksResult = {
  /** Information about the export tasks. */
  exportTasks?: ExportTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportTasksResultSchema: Schema<DescribeExportTasksResult> =
  s.object<DescribeExportTasksResult>(
    {
      exportTasks: s.optional(s.array(s.lazy(() => exportTaskSchema))),
      _keysMap: {
        exportTasks: "ExportTasks",
      },
    },
    { additionalProperties: s.json() },
  );
