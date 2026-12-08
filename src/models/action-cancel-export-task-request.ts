import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCancelExportTaskRequest = {
  /** @default "CancelExportTask" */
  action?: "CancelExportTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ID of the export task. This is the ID returned by the CreateInstanceExportTask and
   * ExportImage operations.
   */
  exportTaskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCancelExportTaskRequestSchema: Schema<ActionCancelExportTaskRequest> =
  s.object<ActionCancelExportTaskRequest>(
    {
      action: s.defaulted(s.literal("CancelExportTask"), "CancelExportTask"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      exportTaskId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        exportTaskId: "ExportTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
