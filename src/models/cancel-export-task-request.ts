import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelExportTaskRequest = {
  /**
   * The ID of the export task. This is the ID returned by the CreateInstanceExportTask and
   * ExportImage operations.
   */
  exportTaskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelExportTaskRequestSchema: Schema<CancelExportTaskRequest> =
  s.object<CancelExportTaskRequest>(
    {
      exportTaskId: s.string(),
      _keysMap: {
        exportTaskId: "ExportTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
