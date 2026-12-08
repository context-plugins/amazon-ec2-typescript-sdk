import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportToS3TaskSchema, type ExportToS3Task } from "./export-to-s3-task.js";
import { instanceExportDetailsSchema, type InstanceExportDetails } from "./instance-export-details.js";
import { stateExportTaskSchema, type StateExportTask } from "./state-export-task.js";
import { tagSchema, type Tag } from "./tag.js";

export type ExportTask = {
  /** A description of the resource being exported. */
  description?: string;
  /** The ID of the export task. */
  exportTaskId?: string;
  exportToS3Task?: ExportToS3Task;
  instanceExportDetails?: InstanceExportDetails;
  /** The state of the export task. */
  state?: StateExportTask;
  /** The status message related to the export task. */
  statusMessage?: string;
  /** The tags for the export task. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskSchema: Schema<ExportTask> = s.object<ExportTask>(
  {
    description: s.optional(s.string()),
    exportTaskId: s.optional(s.string()),
    exportToS3Task: s.optional(s.lazy(() => exportToS3TaskSchema)),
    instanceExportDetails: s.optional(s.lazy(() => instanceExportDetailsSchema)),
    state: s.optional(s.lazy(() => stateExportTaskSchema)),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      description: "Description",
      exportTaskId: "ExportTaskId",
      exportToS3Task: "ExportToS3Task",
      instanceExportDetails: "InstanceExportDetails",
      state: "State",
      statusMessage: "StatusMessage",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
